// src/lib/services/game.service.ts

import { DateTime } from 'luxon';
import type { GameState } from '$lib/types/game.types';
import { GAME_END, GAME_START, GAME_ZONE } from '$lib/config/game';

const STATES: GameState[] = ['not_started', 'active', 'confirmation', 'ended'];

export const gameService = {
	getGameState(now: DateTime = DateTime.now()): GameState {
		const startDate = DateTime.fromISO(GAME_START, { zone: GAME_ZONE });
		const endDate = DateTime.fromISO(GAME_END, { zone: GAME_ZONE });
		const current = now.setZone(GAME_ZONE);

		if (current < startDate) return 'not_started';
		if (current > endDate) return 'ended';
		return 'active';
	},

	/** Préprod ou poste local : même règle que le noindex du layout (host contenant « preprod »). */
	isPreprod(url: URL): boolean {
		return url.hostname.includes('preprod') || url.hostname === 'localhost';
	},

	/**
	 * En préprod uniquement : ?etat=not_started|active|confirmation|ended force l'écran affiché.
	 * Sans paramètre, la préprod affiche le formulaire même avant le début du jeu.
	 */
	getPreviewState(url: URL): GameState | null {
		if (!this.isPreprod(url)) return null;
		const forced = url.searchParams.get('etat') as GameState | null;
		return forced && STATES.includes(forced) ? forced : 'active';
	}
};
