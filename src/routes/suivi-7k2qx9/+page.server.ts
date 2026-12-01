// Espace de suivi des participations (slug volontairement peu devinable).

import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { checkPassword, closeSession, isAuthenticated, openSession } from '$lib/server/admin-auth';
import {
	allParticipations,
	countParticipations,
	deleteParticipations,
	latestParticipations,
	readRange
} from '$lib/server/participations';
import { gameService } from '$lib/services/game.service';

/**
 * Suppression : préprod uniquement, et seulement avant le début du jeu.
 * La préprod écrit dans la même base que la production : après le lancement,
 * supprimer depuis la préprod effacerait de vraies participations.
 */
function canDelete(url: URL): boolean {
	return gameService.isPreprod(url) && gameService.getGameState() === 'not_started';
}

export const prerender = false;

export const load: PageServerLoad = async ({ cookies, url, setHeaders }) => {
	setHeaders({ 'x-robots-tag': 'noindex, nofollow', 'cache-control': 'no-store' });

	if (!isAuthenticated(cookies)) {
		return { authenticated: false as const };
	}

	const { from, to } = readRange(url);
	const [count, latest] = await Promise.all([
		countParticipations(from, to),
		latestParticipations(from, to)
	]);

	return { authenticated: true as const, from, to, count, latest, canDelete: canDelete(url) };
};

export const actions: Actions = {
	login: async ({ request, cookies, url }) => {
		const password = String((await request.formData()).get('password') ?? '');
		if (!checkPassword(password)) {
			return fail(401, { error: 'Mot de passe incorrect' });
		}
		openSession(cookies, url.pathname);
		redirect(303, url.pathname);
	},
	delete: async ({ request, cookies, url }) => {
		if (!isAuthenticated(cookies) || !canDelete(url))
			return fail(403, { error: 'Action non autorisée' });
		const id = Number((await request.formData()).get('id'));
		if (!Number.isInteger(id)) return fail(400, { error: 'Participation inconnue' });
		await deleteParticipations([id]);
		return { deleted: 1 };
	},
	deleteAll: async ({ cookies, url }) => {
		if (!isAuthenticated(cookies) || !canDelete(url))
			return fail(403, { error: 'Action non autorisée' });
		const { from, to } = readRange(url);
		const rows = await allParticipations(from, to);
		const deleted = await deleteParticipations(rows.map((r) => r.id));
		return { deleted };
	},
	logout: async ({ cookies, url }) => {
		closeSession(cookies, url.pathname);
		redirect(303, url.pathname);
	}
};
