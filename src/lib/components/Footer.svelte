<script lang="ts">
	import { asset, resolve } from '$app/paths';

	const links = [
		{
			title: 'Mentions légales',
			href: resolve('/mentions-legales'),
			blank: false
		},
		{
			title: 'Règlement du jeu',
			href: asset('/reglement.pdf'),
			blank: true
		},
		{
			title: 'Politique de confidentialité',
			href: resolve('/politique-confidentialite'),
			blank: false
		}
	];
</script>

<footer
	class="relative z-50 flex items-center justify-center gap-x-12 bg-brown py-6 max-lg:flex-wrap max-lg:gap-y-2"
>
	{#each links as link, i (i)}
		<p
			class="relative {i !== 0
				? 'before:absolute before:top-[10%] before:-left-6 before:h-4/5 before:w-[2px] before:bg-yellow'
				: ''}"
		>
			<!-- eslint-disable svelte/no-navigation-without-resolve -- href déjà passé par resolve()/asset() dans links -->
			<a
				href={link.href}
				target={link.blank ? '_blank' : undefined}
				class="text-p font-semibold hover:font-bold hover:underline"
			>
				{link.title}
			</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		</p>
	{/each}
</footer>
