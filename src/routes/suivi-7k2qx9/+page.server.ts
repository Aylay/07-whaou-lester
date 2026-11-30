// Espace de suivi des participations (slug volontairement peu devinable).

import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { checkPassword, closeSession, isAuthenticated, openSession } from '$lib/server/admin-auth';
import { countParticipations, latestParticipations, readRange } from '$lib/server/participations';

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

	return { authenticated: true as const, from, to, count, latest };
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
	logout: async ({ cookies, url }) => {
		closeSession(cookies, url.pathname);
		redirect(303, url.pathname);
	}
};
