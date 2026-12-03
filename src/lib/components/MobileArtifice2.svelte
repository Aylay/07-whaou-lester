<script lang="ts">
	import Smiley from '$lib/assets/Smiley.svelte';
	import { onMount } from 'svelte';

	let { noMargin = false }: { noMargin?: boolean } = $props();

	let isMobile = $state<boolean>(false);

	onMount(() => {
		if (window.innerWidth < 1024) {
			isMobile = true;
		}
	});
</script>

{#if isMobile}
	<div
		class={[
			!noMargin && 'mt-3 pt-18',
			'-ml-6 flex w-[calc(100%+4.8rem)] items-end justify-between gap-3 overflow-hidden'
		]}
	>
		<div class="flex-1">
			<img src="/img/girafe1mobile.webp" alt="girage" class="h-auto w-full" />
		</div>
		<div class="relative flex-1">
			<img src="/img/crepeswhaou.webp" alt="crepes Whaou!" class="h-auto w-full" />
			<Smiley newClass="w-[25%] left-[6.5%] bottom-[8%] absolute" />
		</div>
	</div>
{/if}
