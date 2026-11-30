// Export CSV des participations sur une période.

import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { isAuthenticated } from '$lib/server/admin-auth';
import { allParticipations, readRange, toCsv } from '$lib/server/participations';

export const prerender = false;

export const GET: RequestHandler = async ({ cookies, url }) => {
	if (!isAuthenticated(cookies)) error(404);

	const { from, to } = readRange(url);
	const csv = toCsv(await allParticipations(from, to));

	return new Response(csv, {
		headers: {
			'content-type': 'text/csv; charset=utf-8',
			'content-disposition': `attachment; filename="participations_${from}_${to}.csv"`,
			'cache-control': 'no-store',
			'x-robots-tag': 'noindex, nofollow'
		}
	});
};
