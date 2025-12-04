<script lang="ts">
	import { onMount } from 'svelte';

	let {
		children,
		delay = 0
	}: {
		children: any;
		delay?: number;
	} = $props();

	let isVisible = $state(false);

	onMount(() => {
		setTimeout(() => {
			isVisible = true;
		}, delay);
	});
</script>

<div class="transition-all duration-1000 {isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}">
	{@render children()}
</div>
