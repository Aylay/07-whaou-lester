// src/hooks.client.ts
import { initBotId } from 'botid/client/core';

export function init() {
	initBotId({
		protect: [{ path: '/api/participate', method: 'POST' }]
	});
}
