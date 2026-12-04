<script lang="ts">
	import Balloon from '$lib/assets/Balloon.svelte';
	import Plane from '$lib/assets/Plane.svelte';
	import Smiley from '$lib/assets/Smiley.svelte';
</script>

<!--
	Décors de bureau, dimensionnés sur la hauteur de l'écran (dvh) et non plus sur la largeur des colonnes :
	sur un portable 13 pouces (environ 800 px de haut), les loupes passaient sous l'en-tête
	et la girafe était masquée.
	- 35.5dvh : la taille d'origine sur un écran de 1080 px de haut (384 px).
	- top : jamais au-dessus de 240 px, la hauteur de l'en-tête sur ordinateur.
-->
<section class="fixed inset-x-0 bottom-0 z-0">
	<div class="bigContainer flex gap-6">
		<p class="flex-2">&nbsp;</p>
		<p class="flex-2">&nbsp;</p>
		<div class="flex flex-2 justify-center">
			<div class="relative w-full max-w-[35.5dvh]">
				<img src="/img/girafe1.webp" alt="girafe" class="h-auto w-full" />
				<Balloon newClass="rotate-[-29.37deg] w-[27.3%] right-[10%] bottom-[30%] absolute" />
			</div>
		</div>
	</div>
</section>

<section class="fixed inset-x-0 top-[max(240px,30.5dvh)] z-0">
	<div class="bigContainer flex gap-6">
		<div class="flex flex-2 justify-center">
			<div class="relative w-full max-w-[35.5dvh]">
				<img src="/img/crepes2.webp" alt="crêpe" class="h-auto w-full" />
				<Plane newClass="rotate-[14.31deg] w-[36.5%] right-[10%] -bottom-[12%] absolute" />
			</div>
		</div>
		<p class="flex-2">&nbsp;</p>
		<div class="flex flex-2 justify-center">
			<div class="relative w-full max-w-[35.5dvh]">
				<img src="/img/crepeswhaou.webp" alt="crêpes Whaou!" class="h-auto w-full" />
				<Smiley newClass="w-[25%] left-[6.5%] bottom-[12%] absolute" />
			</div>
		</div>
	</div>
</section>
