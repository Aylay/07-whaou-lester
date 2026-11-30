// src/lib/server/r2.ts
// Stockage des preuves d'achat sur Cloudflare R2 (API S3).

import { DeleteObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { env } from '$env/dynamic/private';

let client: S3Client | null = null;

function r2() {
	if (!client) {
		client = new S3Client({
			region: 'auto',
			// Bucket en juridiction UE : https://<ACCOUNT_ID>.eu.r2.cloudflarestorage.com
			endpoint: env.R2_ENDPOINT,
			credentials: {
				accessKeyId: env.R2_ACCESS_KEY_ID ?? '',
				secretAccessKey: env.R2_SECRET_ACCESS_KEY ?? ''
			}
		});
	}
	return client;
}

export function publicUrl(key: string): string {
	return `${(env.R2_PUBLIC_URL ?? '').replace(/\/$/, '')}/${key}`;
}

export async function uploadProof(key: string, body: Uint8Array, contentType: string) {
	await r2().send(
		new PutObjectCommand({
			Bucket: env.R2_BUCKET,
			Key: key,
			Body: body,
			ContentType: contentType
		})
	);
}

export async function deleteProof(key: string) {
	await r2().send(new DeleteObjectCommand({ Bucket: env.R2_BUCKET, Key: key }));
}
