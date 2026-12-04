<script lang="ts">
	import { DateTime } from 'luxon';
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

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
				<!-- eslint-disable svelte/no-navigation-without-resolve -- resolve() + query string, la règle ne lit pas les template literals -->
				<a
					href={`${resolve('/suivi-7k2qx9/export')}?from=${data.from}&to=${data.to}`}
					class="rounded-lg bg-brown px-3 py-2 font-extrabold text-white"
					data-sveltekit-reload>Télécharger le CSV</a
				>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			</form>

			<p class="mt-6">
				<strong class="font-extrabold">{data.count.toLocaleString('fr-FR')}</strong>
				participation{data.count > 1 ? 's' : ''} du {DateTime.fromISO(data.from).toFormat(
					'dd/MM/yyyy'
				)} au {DateTime.fromISO(data.to).toFormat('dd/MM/yyyy')}
			</p>

			{#if data.canDelete}
				<div class="mt-6 rounded-lg border border-red p-3 text-mention">
					<p>
						<strong class="font-extrabold">Préprod :</strong> la suppression est possible jusqu'au début
						du jeu. Les preuves sont aussi supprimées.
					</p>
					{#if form?.deleted !== undefined}
						<p class="mt-1 font-extrabold">
							{form.deleted} participation{form.deleted > 1 ? 's' : ''} supprimée{form.deleted > 1
								? 's'
								: ''}.
						</p>
					{/if}
					{#if data.count > 0}
						<form
							method="POST"
							action="?/deleteAll&from={data.from}&to={data.to}"
							class="mt-2"
							onsubmit={(e) => {
								if (!confirm(`Supprimer les ${data.count} participations de la période ?`))
									e.preventDefault();
							}}
						>
							<button class="rounded-lg bg-red px-3 py-2 font-extrabold text-white">
								Supprimer toute la période ({data.count})
							</button>
						</form>
					{/if}
				</div>
			{/if}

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
								<th class="p-2">Anti-robot</th>
								{#if data.canDelete}<th class="p-2"></th>{/if}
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
										<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- URL externe du stockage -->
										<a href={row.proof_url} target="_blank" rel="noopener" class="underline">Voir</a
										>
									</td>
									<td class="p-2 whitespace-nowrap">
										{#if row.bot_suspect}<span class="font-extrabold text-red">À vérifier</span
											>{/if}
									</td>
									{#if data.canDelete}
										<td class="p-2">
											<form
												method="POST"
												action="?/delete&from={data.from}&to={data.to}"
												onsubmit={(e) => {
													if (
														!confirm(
															`Supprimer la participation de ${row.first_name} ${row.last_name} ?`
														)
													)
														e.preventDefault();
												}}
											>
												<input type="hidden" name="id" value={row.id} />
												<button class="text-red underline">Supprimer</button>
											</form>
										</td>
									{/if}
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			{/if}
		{/if}
	</div>
</div>
