// src/lib/config/game.ts
// Configuration partagée client + serveur. Tout ce qui change d'une opération à l'autre est ici.

/** Début et fin du jeu, heure de Paris. */
export const GAME_START = '2026-12-15T00:00:00';
export const GAME_END = '2027-03-15T23:59:59';
export const GAME_ZONE = 'Europe/Paris';

/**
 * Preuve d'achat.
 * - Photos : jusqu'à 10 Mo, réduites dans le navigateur avant l'envoi (quelques centaines de Ko).
 * - PDF : 4 Mo max, envoyés tels quels. Vercel refuse toute requête de plus de 4,5 Mo.
 * - PROOF_MAX_SIZE : ce que le serveur accepte réellement (fichier reçu, après réduction).
 */
export const PROOF_IMAGE_MAX_SIZE = 10 * 1024 * 1024;
export const PROOF_PDF_MAX_SIZE = 4 * 1024 * 1024;
export const PROOF_MAX_SIZE = 4 * 1024 * 1024;
export const PROOF_MIME_TYPES = ['image/jpeg', 'image/png', 'application/pdf'] as const;

/** Codes EAN des produits éligibles. */
export const VALID_EAN_CODES: readonly string[] = [
	'3252753020003',
	'3252753110001',
	'3252753100002',
	'3255290252623',
	'3243610097474',
	'3255290250520',
	'3255290252777',
	'3255290250797',
	'3322680010290',
	'3255290254085',
	'3255290253965',
	'3255290253033',
	'3243610060249',
	'3255290254559',
	'3255290254566',
	'3255290254573',
	'3255290254207',
	'3255290254528',
	'3252755250002',
	'3255290254016',
	'3255290252050',
	'3252755150005',
	'3255290254078',
	'3252755350009',
	'3255290254184',
	'3255290250285',
	'3322680005289',
	'3322680009799',
	'3322680009935',
	'3322680009942',
	'3322680009966',
	'3322680009980',
	'3322680010405',
	'3322680010412',
	'3322680010481',
	'3322680010498',
	'3322680010504',
	'3322680010511',
	'3322680010528',
	'3322680010535',
	'3322680010672',
	'3322680010689',
	'3322680010801',
	'3322680010818',
	'3322680010894',
	'3322680010924',
	'3322680010993',
	'3322680011013',
	'3322680011082',
	'3322680011105',
	'3322680011099',
	'3322680011136',
	'3322680011150',
	'3322680011129',
	'3243610099492',
	'3243610099508',
	'3243610099515',
	'3322680011198',
	'3255290254580',
	'3255290254597',
	'3255290254719'
];
