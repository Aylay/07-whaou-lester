// src/lib/server/admin-auth.ts
// Session de l'espace de suivi : cookie signé HMAC, sans base de données.

import { createHmac, timingSafeEqual } from 'node:crypto';
import type { Cookies } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

export const ADMIN_COOKIE = 'tms_suivi';
const SESSION_DAYS = 7;

function sign(value: string): string {
	return createHmac('sha256', env.ADMIN_SESSION_SECRET ?? '')
		.update(value)
		.digest('hex');
}

function safeEqual(a: string, b: string): boolean {
	const ba = Buffer.from(a);
	const bb = Buffer.from(b);
	return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export function checkPassword(password: string): boolean {
	if (!env.ADMIN_PASSWORD || !env.ADMIN_SESSION_SECRET) return false;
	return safeEqual(sign(password), sign(env.ADMIN_PASSWORD));
}

export function openSession(cookies: Cookies, path: string) {
	const expires = Date.now() + SESSION_DAYS * 24 * 3600 * 1000;
	cookies.set(ADMIN_COOKIE, `${expires}.${sign(String(expires))}`, {
		path,
		httpOnly: true,
		secure: true,
		sameSite: 'strict',
		maxAge: SESSION_DAYS * 24 * 3600
	});
}

export function closeSession(cookies: Cookies, path: string) {
	cookies.delete(ADMIN_COOKIE, { path });
}

export function isAuthenticated(cookies: Cookies): boolean {
	if (!env.ADMIN_SESSION_SECRET) return false;
	const value = cookies.get(ADMIN_COOKIE);
	if (!value) return false;
	const [expires, signature] = value.split('.');
	if (!expires || !signature || Number(expires) < Date.now()) return false;
	return safeEqual(signature, sign(expires));
}
