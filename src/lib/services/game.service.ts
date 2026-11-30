// src/lib/services/game.service.ts

import { DateTime } from 'luxon';
import type { GameState } from '$lib/types/game.types';
import { GAME_END, GAME_START, GAME_ZONE } from '$lib/config/game';

export const gameService = {
	getGameState(now: DateTime = DateTime.now()): GameState {
		const startDate = DateTime.fromISO(GAME_START, { zone: GAME_ZONE });
		const endDate = DateTime.fromISO(GAME_END, { zone: GAME_ZONE });
		const current = now.setZone(GAME_ZONE);

		if (current < startDate) return 'not_started';
		if (current > endDate) return 'ended';
		return 'active';
	}
};
