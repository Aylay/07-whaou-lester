// src/routes/api/participate/+server.ts
// Point d'entrée unique d'une participation : anti-bot, contrôles, enregistrement, preuve, email.

import { json } from '@sveltejs/kit';
import { checkBotId } from 'botid/server';
import { DateTime } from 'luxon';
import type { RequestHandler } from './$types';
import { gameService } from '$lib/services/game.service';
import { GAME_ZONE, PROOF_MAX_SIZE, VALID_EAN_CODES } from '$lib/config/game';
import { supabase, TABLE } from '$lib/server/supabase';
import { deleteProof, publicUrl, uploadProof } from '$lib/server/r2';
import { sendConfirmationEmail } from '$lib/server/brevo';

const ALREADY_PLAYED = "Vous avez déjà participé aujourd'hui. Revenez demain !";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Type réel du fichier d'après ses premiers octets (on ne fait pas confiance au type annoncé). */
function sniffType(bytes: Uint8Array): { mime: string; ext: string } | null {
	if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
		return { mime: 'image/jpeg', ext: 'jpg' };
	}
	if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
		return { mime: 'image/png', ext: 'png' };
	}
	if (bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) {
		return { mime: 'application/pdf', ext: 'pdf' };
	}
	return null;
}

function text(form: FormData, key: string, max = 100): string {
	const value = form.get(key);
	return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export const POST: RequestHandler = async ({ request, url }) => {
	// 1. Anti-bot : on ne bloque pas, on marque. Certains réseaux (entreprises, bloqueurs)
	// empêchent la vérification de tourner chez de vrais participants : leur participation
	// est enregistrée avec bot_suspect = true, à vérifier avant le tirage.
	// Mode Basic (gratuit). Les en-têtes sont passés explicitement : on n'est pas sur Next.js.
	const verification = await checkBotId({
		advancedOptions: {
			checkLevel: 'basic',
			headers: Object.fromEntries(request.headers)
		}
	});
	const botSuspect = verification.isBot;
	if (botSuspect) {
		console.warn('⚠️ BotID : participation marquée à vérifier', request.headers.get('user-agent'));
	}

	// 2. Jeu ouvert ? (la préprod accepte les participations à toute date, pour les tests)
	if (!gameService.isPreprod(url) && gameService.getGameState() !== 'active') {
		return json({ message: "Le jeu n'est pas ouvert." }, { status: 403 });
	}

	// 3. Contrôle des champs
	let form: FormData;
	try {
		form = await request.formData();
	} catch {
		return json({ message: 'Requête invalide' }, { status: 400 });
	}

	const firstName = text(form, 'firstName');
	const lastName = text(form, 'lastName');
	const email = text(form, 'email', 254).toLowerCase();
	const eanCode = text(form, 'eanCode', 20);
	const file = form.get('receiptFile');
	const accepted = ['acceptReglement', 'age'].every((k) => form.get(k) === 'true');

	if (firstName.length < 2 || lastName.length < 2) {
		return json({ message: 'Nom et prénom obligatoires' }, { status: 400 });
	}
	if (!EMAIL_REGEX.test(email)) {
		return json({ message: "L'email n'est pas valide" }, { status: 400 });
	}
	if (!VALID_EAN_CODES.includes(eanCode)) {
		return json({ message: "Ce code-barres n'est pas valide pour ce jeu" }, { status: 400 });
	}
	if (!accepted) {
		return json({ message: 'Vous devez accepter les conditions du jeu' }, { status: 400 });
	}
	if (!(file instanceof File) || file.size === 0 || file.size > PROOF_MAX_SIZE) {
		return json({ message: "La preuve d'achat est manquante ou trop lourde" }, { status: 400 });
	}

	const bytes = new Uint8Array(await file.arrayBuffer());
	const type = sniffType(bytes);
	if (!type) {
		return json({ message: 'Format de fichier non accepté (JPG, PNG, PDF)' }, { status: 400 });
	}

	// 4. Enregistrement : les index uniques de la base garantissent 1 participation / jour
	const day = DateTime.now().setZone(GAME_ZONE).toISODate();
	const proofKey = `proofs/${day}/${crypto.randomUUID()}.${type.ext}`;

	const { data, error } = await supabase()
		.from(TABLE)
		.insert({
			first_name: firstName,
			last_name: lastName,
			email,
			ean_code: eanCode,
			proof_key: proofKey,
			proof_url: publicUrl(proofKey),
			...(botSuspect ? { bot_suspect: true } : {})
		} as never)
		.select('id')
		.single();

	if (error) {
		if (error.code === '23505') {
			return json({ message: ALREADY_PLAYED }, { status: 409 });
		}
		console.error('❌ Supabase insert:', error);
		return json({ message: 'Une erreur est survenue. Veuillez réessayer.' }, { status: 500 });
	}

	const id = (data as { id: number }).id;

	// 5. Preuve d'achat sur R2 (si échec, on annule la participation pour que la personne puisse réessayer)
	try {
		await uploadProof(proofKey, bytes, type.mime);
	} catch (err) {
		console.error('❌ Upload R2:', err);
		await supabase().from(TABLE).delete().eq('id', id);
		await deleteProof(proofKey).catch(() => {});
		return json({ message: 'Une erreur est survenue. Veuillez réessayer.' }, { status: 500 });
	}

	// 6. Email de confirmation (non bloquant : la participation est déjà enregistrée)
	try {
		await sendConfirmationEmail(email, firstName);
	} catch (err) {
		console.error('⚠️ Email Brevo:', err);
	}

	return json({ success: true });
};
