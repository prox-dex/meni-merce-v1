<script lang="ts">
	import { onMount } from 'svelte';

	let {
		words = [],
		class: className = ""
	}: {
		words?: string[];
		class?: string;
	} = $props();

	let currentIndex = $state(0);
	let isVisible = $state(true);

	onMount(() => {
		const interval = setInterval(() => {
			isVisible = false;
			setTimeout(() => {
				currentIndex = (currentIndex + 1) % words.length;
				isVisible = true;
			}, 500);
		}, 3000);

		return () => clearInterval(interval);
	});
</script>

{#if words.length > 0}
	<span class="inline-block transition-all duration-500 {isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'} {className}">
		{words[currentIndex]}
	</span>
{/if}
