// src/lib/services/validation.service.ts

import type { FormData, FormErrors } from '$lib/types/form.types';
import { VALID_EAN_CODES } from '$lib/config/game';

export const validationService = {
	validateForm(data: FormData): FormErrors {
		const errors: FormErrors = {};

		// Prénom
		if (!data.firstName.trim()) {
			errors.firstName = 'Le prénom est obligatoire';
		} else if (data.firstName.trim().length < 2) {
			errors.firstName = 'Le prénom doit contenir au moins 2 caractères';
		}

		// Nom
		if (!data.lastName.trim()) {
			errors.lastName = 'Le nom est obligatoire';
		} else if (data.lastName.trim().length < 2) {
			errors.lastName = 'Le nom doit contenir au moins 2 caractères';
		}

		// Email
		if (!data.email.trim()) {
			errors.email = "L'email est obligatoire";
		} else if (!this.isValidEmail(data.email)) {
			errors.email = "L'email n'est pas valide";
		}

		// Code EAN
		if (!data.eanCode.trim()) {
			errors.eanCode = 'Le code-barres du produit est obligatoire';
		} else if (!this.isValidEAN(data.eanCode)) {
			errors.eanCode = "Ce code-barres n'est pas valide pour ce jeu";
		}

		// Ticket d'achat
		if (!data.receiptFile) {
			errors.receiptFile = "Le ticket d'achat est obligatoire";
		} else if (!this.isValidImageFile(data.receiptFile)) {
			errors.receiptFile = 'Le fichier doit être une image (JPG, PNG, PDF)';
		}

		// RGPD
		if (!data.rgpd) {
			errors.rgpd =
				'Vous devez accepter que vos données puissent être recueillies et conservées pour participer au jeu';
		}

		// Règlement (obligatoire)
		if (!data.acceptReglement) {
			errors.acceptReglement = 'Vous devez accepter le règlement du jeu';
		}

		// Age (obligatoire)
		if (!data.age) {
			errors.age =
				"Vous devez certifier avoir plus de 18 ans ou avoir obtenu l'autorisation parentale pour participer au jeu";
		}

		// Message global si erreurs
		if (Object.keys(errors).length > 0) {
			errors.global = 'Veuillez corriger les erreurs ci-dessus.';
		}

		return errors;
	},

	isValidEmail(email: string): boolean {
		const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return regex.test(email);
	},

	isValidEAN(eanCode: string): boolean {
		return VALID_EAN_CODES.includes(eanCode.trim());
	},

	isValidImageFile(file: File): boolean {
		const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
		const maxSize = 4 * 1024 * 1024;

		if (!validTypes.includes(file.type)) {
			return false;
		}

		if (file.size > maxSize) {
			return false;
		}

		return true;
	}
};
