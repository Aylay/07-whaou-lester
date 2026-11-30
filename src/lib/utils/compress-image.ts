// src/lib/utils/compress-image.ts
// Réduit les photos de tickets avant envoi (JPEG, 1600 px max). Les PDF passent tels quels.

const MAX_SIDE = 1600;
const QUALITY = 0.8;
const SKIP_UNDER = 400 * 1024;

export async function compressImage(file: File): Promise<File> {
	if (!file.type.startsWith('image/') || file.size < SKIP_UNDER) return file;

	try {
		const bitmap = await createImageBitmap(file);
		const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
		const width = Math.round(bitmap.width * scale);
		const height = Math.round(bitmap.height * scale);

		const canvas = document.createElement('canvas');
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext('2d');
		if (!ctx) return file;
		ctx.fillStyle = '#fff'; // fond blanc pour les PNG transparents
		ctx.fillRect(0, 0, width, height);
		ctx.drawImage(bitmap, 0, 0, width, height);
		bitmap.close();

		const blob = await new Promise<Blob | null>((resolve) =>
			canvas.toBlob(resolve, 'image/jpeg', QUALITY)
		);
		if (!blob || blob.size >= file.size) return file;

		const name = file.name.replace(/\.[^.]+$/, '') + '.jpg';
		return new File([blob], name, { type: 'image/jpeg' });
	} catch {
		return file; // navigateur trop ancien : on envoie l'original
	}
}
