<script lang="ts">
	import { onMount } from 'svelte';

	import Plane from '$lib/assets/Plane.svelte';
	import Balloon from '$lib/assets/Balloon.svelte';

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
			!noMargin && 'mb-3',
			'-ml-6 flex w-[calc(100%+4.8rem)] items-center justify-between gap-3 overflow-hidden'
		]}
	>
		<div class="relative flex-1">
			<img src="/img/crepes2.webp" alt="pancake" class="h-auto w-full" />
			<Plane newClass="rotate-[14.31deg] w-[36.5%] -right-[45%] top-0 absolute" />
			<Balloon newClass="rotate-[-29.37deg] w-[27.3%] -right-[78%] bottom-[17%] absolute" />
		</div>
		<p class="flex-1">&nbsp;</p>
	</div>
{/if}
