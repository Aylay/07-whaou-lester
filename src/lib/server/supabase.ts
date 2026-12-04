// src/lib/server/supabase.ts
// Client serveur uniquement (clé secret). Ne jamais importer côté navigateur.

import { createClient } from '@supabase/supabase-js';
import { env } from '$env/dynamic/private';

export const TABLE = 'participations';

export interface Participation {
	id: number;
	created_at: string;
	participation_day: string;
	first_name: string;
	last_name: string;
	email: string;
	ean_code: string;
	proof_key: string;
	proof_url: string;
	bot_suspect?: boolean;
}

let client: ReturnType<typeof createClient> | null = null;

export function supabase() {
	if (!client) {
		if (!env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) {
			throw new Error('SUPABASE_URL / SUPABASE_SECRET_KEY manquants');
		}
		client = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
			auth: { persistSession: false, autoRefreshToken: false }
		});
	}
	return client;
}
