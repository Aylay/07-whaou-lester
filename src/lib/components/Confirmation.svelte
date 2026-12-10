<script lang="ts">
	import { asset } from '$app/paths';
	import MobileArtifice1 from './MobileArtifice1.svelte';
	import MobileArtifice2 from './MobileArtifice2.svelte';
</script>

<div class="text-center">
	<p class="bg-specific-brown py-2 text-h6m lg:text-h6">Du 15/12/2026 au 15/03/2027</p>
</div>
<div class="mt-5 rounded-[1.6rem] bg-yellow pt-5.5 pb-4 text-center">
	<span class="font-coffee text-h3m tracking-[1px] text-pink uppercase lg:text-h3"
		>Merci pour <br class="max-lg:hidden" />votre <br class="lg:hidden" />participation
		<br class="max-lg:hidden" />au jeu de</span
	><br />
	<span
		class="text-stroke-outside-6 mt-1.5 mb-0.5 inline-block font-sirenia text-h4m text-brown lg:my-1.5 lg:text-h4"
		>la Chandeleur</span
	><br />
	<span class="font-coffee text-h3m tracking-[1px] text-pink uppercase lg:text-h3"
		>Whaou! et Le ster</span
	>
</div>
<p class="mt-5 mb-2.5 text-center text-mention font-medium lg:text-p">
	N'oubliez pas de télécharger et d'imprimer <br />votre livret de recettes gourmandes <br />en
	cliquant sur le lien ci-dessous.
</p>
<p class="text-center">
	<a href={asset('/livret-chandeleur.pdf')} download class="cta livret block"
		>Recevoir mon livret de recettes</a
	>
</p>
<p
	class="mt-8 mb-2 text-center font-coffee text-h7m tracking-[1px] text-white uppercase lg:text-h7"
>
	Les gagnants des 5 expériences <br />insolites seront tirés au sort
</p>
<div class="text-center">
	<p class="bg-specific-brown py-2 text-h6m lg:text-h6">au plus tard le 22 mars 2027</p>
</div>
<p class="my-2 text-center font-coffee text-h7m tracking-[1px] text-white uppercase lg:text-h7">
	et contactés par e-mail pour<br />
	leur remettre leur cadeau !
</p>
<p class="mt-2 mb-8 text-center text-mention font-medium lg:text-p">
	N’oubliez pas de conserver votre preuve d’achat, elle peut vous être demandée dans la cadre de la
	gestion de l’offre.
</p>
<MobileArtifice1 />
<p class="text-center font-coffee text-h7m tracking-[1px] text-white uppercase lg:text-h7">
	En attendant, découvrez <br />
	toutes nos gourmandises sur <br /><a
		href="https://www.lesterlepatissier.com/"
		title="Le Ster"
		class="text-yellow underline transition-colors hover:text-white"
		target="_blank">lesterlepatissier.com</a
	>
	et
	<a
		href="https://whaou.com/"
		title="Whaou!"
		class="text-yellow underline transition-colors hover:text-white"
		target="_blank">whaou.com</a
	>.
</p>
<MobileArtifice2 />
