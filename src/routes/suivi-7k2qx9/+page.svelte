<script lang="ts">
	import { DateTime } from 'luxon';
	import { page } from '$app/state';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const exportUrl = $derived(
		data.authenticated ? `${page.url.pathname}/export?from=${data.from}&to=${data.to}` : ''
	);

	function formatDate(iso: string) {
		return DateTime.fromISO(iso).setZone('Europe/Paris').toFormat('dd/MM/yyyy HH:mm');
	}
</script>

<svelte:head>
	<meta name="robots" content="noindex, nofollow" />
	<title>Suivi des participations</title>
</svelte:head>

<div class="fixed inset-0 z-50 overflow-auto bg-white">
	<div class="mx-auto max-w-[110rem] p-6 font-base text-p text-brown">
		{#if !data.authenticated}
			<form method="POST" action="?/login" class="mx-auto mt-20 flex max-w-[36rem] flex-col gap-3">
				<h1 class="text-h6 font-extrabold">Suivi des participations</h1>
				<input
					type="password"
					name="password"
					placeholder="Mot de passe"
					autocomplete="current-password"
					required
					class="rounded-lg border border-brown bg-white px-3 py-2"
				/>
				{#if form?.error}
					<p class="text-mention text-red">{form.error}</p>
				{/if}
				<button class="rounded-lg bg-brown px-3 py-2 font-extrabold text-white">Se connecter</button
				>
			</form>
		{:else}
			<div class="flex flex-wrap items-center justify-between gap-3">
				<h1 class="text-h6 font-extrabold">Suivi des participations</h1>
				<form method="POST" action="?/logout">
					<button class="text-mention underline">Se déconnecter</button>
				</form>
			</div>

			<form method="GET" class="mt-6 flex flex-wrap items-end gap-3">
				<label class="flex flex-col gap-1 text-mention">
					Du
					<input
						type="date"
						name="from"
						value={data.from}
						class="rounded-lg border border-brown bg-white px-3 py-2 text-p"
					/>
				</label>
				<label class="flex flex-col gap-1 text-mention">
					Au
					<input
						type="date"
						name="to"
						value={data.to}
						class="rounded-lg border border-brown bg-white px-3 py-2 text-p"
					/>
				</label>
				<button class="rounded-lg border border-brown px-3 py-2 font-extrabold">Filtrer</button>
				<a
					href={exportUrl}
					class="rounded-lg bg-brown px-3 py-2 font-extrabold text-white"
					data-sveltekit-reload>Télécharger le CSV</a
				>
			</form>

			<p class="mt-6">
				<strong class="font-extrabold">{data.count.toLocaleString('fr-FR')}</strong>
				participation{data.count > 1 ? 's' : ''} du {DateTime.fromISO(data.from).toFormat(
					'dd/MM/yyyy'
				)} au {DateTime.fromISO(data.to).toFormat('dd/MM/yyyy')}
			</p>

			{#if data.latest.length}
				<p class="mt-6 text-mention">
					{data.latest.length > 1 ? `Les ${data.latest.length} dernières` : 'La dernière'} de la période
					:
				</p>
				<div class="mt-2 overflow-x-auto">
					<table class="w-full text-left text-mention">
						<thead>
							<tr class="border-b border-brown">
								<th class="p-2">Date</th>
								<th class="p-2">Nom</th>
								<th class="p-2">Prénom</th>
								<th class="p-2">Email</th>
								<th class="p-2">EAN</th>
								<th class="p-2">Preuve</th>
							</tr>
						</thead>
						<tbody>
							{#each data.latest as row (row.id)}
								<tr class="border-b border-greyperle">
									<td class="p-2 whitespace-nowrap">{formatDate(row.created_at)}</td>
									<td class="p-2">{row.last_name}</td>
									<td class="p-2">{row.first_name}</td>
									<td class="p-2">{row.email}</td>
									<td class="p-2">{row.ean_code}</td>
									<td class="p-2">
										<a href={row.proof_url} target="_blank" rel="noopener" class="underline">Voir</a
										>
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			{/if}
		{/if}
	</div>
</div>
