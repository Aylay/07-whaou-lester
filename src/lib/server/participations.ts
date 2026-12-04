// src/lib/server/participations.ts
// Lecture des participations pour l'espace de suivi et les exports.

import { DateTime } from 'luxon';
import { GAME_END, GAME_START, GAME_ZONE } from '$lib/config/game';
import { supabase, TABLE, type Participation } from './supabase';
import { deleteProof } from './r2';

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Période demandée (from/to au format AAAA-MM-JJ), par défaut toute la durée du jeu. */
export function readRange(url: URL) {
	const defFrom = DateTime.fromISO(GAME_START, { zone: GAME_ZONE }).toISODate() as string;
	const defTo = DateTime.fromISO(GAME_END, { zone: GAME_ZONE }).toISODate() as string;
	const from = url.searchParams.get('from') ?? '';
	const to = url.searchParams.get('to') ?? '';
	return { from: DAY.test(from) ? from : defFrom, to: DAY.test(to) ? to : defTo };
}

export async function countParticipations(from: string, to: string): Promise<number> {
	const { count, error } = await supabase()
		.from(TABLE)
		.select('id', { count: 'exact', head: true })
		.gte('participation_day', from)
		.lte('participation_day', to);
	if (error) throw error;
	return count ?? 0;
}

export async function latestParticipations(from: string, to: string, limit = 50) {
	const { data, error } = await supabase()
		.from(TABLE)
		.select('*')
		.gte('participation_day', from)
		.lte('participation_day', to)
		.order('id', { ascending: false })
		.limit(limit);
	if (error) throw error;
	return (data ?? []) as Participation[];
}

/** Toutes les participations de la période, par pages de 1000 (limite de l'API Supabase). */
export async function allParticipations(from: string, to: string): Promise<Participation[]> {
	const rows: Participation[] = [];
	const page = 1000;
	for (let offset = 0; ; offset += page) {
		const { data, error } = await supabase()
			.from(TABLE)
			.select('*')
			.gte('participation_day', from)
			.lte('participation_day', to)
			.order('id', { ascending: true })
			.range(offset, offset + page - 1);
		if (error) throw error;
		rows.push(...((data ?? []) as Participation[]));
		if (!data || data.length < page) break;
	}
	return rows;
}

function csvCell(value: string | number): string {
	let s = String(value);
	// Neutralise les formules Excel / Google Sheets
	if (/^[=+\-@]/.test(s)) s = `'${s}`;
	return /[;"\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** CSV au format Excel FR : séparateur « ; », UTF-8 avec BOM, heure de Paris. */
export function toCsv(rows: Participation[]): string {
	const header = [
		'ID',
		'Date',
		'Heure',
		'Nom',
		'Prénom',
		'Email',
		'Code EAN',
		"Preuve d'achat",
		'Anti-robot'
	];
	const lines = rows.map((r) => {
		const at = DateTime.fromISO(r.created_at).setZone(GAME_ZONE);
		return [
			r.id,
			at.toFormat('dd/MM/yyyy'),
			at.toFormat('HH:mm:ss'),
			r.last_name,
			r.first_name,
			r.email,
			r.ean_code,
			r.proof_url,
			r.bot_suspect ? 'À vérifier' : ''
		]
			.map(csvCell)
			.join(';');
	});
	return '﻿' + [header.join(';'), ...lines].join('\r\n') + '\r\n';
}

/** Supprime des participations et leurs preuves sur R2. Renvoie le nombre de lignes supprimées. */
export async function deleteParticipations(ids: number[]): Promise<number> {
	if (!ids.length) return 0;
	const { data, error } = await supabase().from(TABLE).delete().in('id', ids).select('proof_key');
	if (error) throw error;
	const rows = (data ?? []) as Pick<Participation, 'proof_key'>[];
	await Promise.all(rows.map((r) => deleteProof(r.proof_key).catch(() => {})));
	return rows.length;
}
