<script lang="ts">
	import { onMount } from 'svelte';

	let mounted = $state(false);

	onMount(() => {
		mounted = true;
	});
</script>

<div class="absolute inset-0 overflow-hidden pointer-events-none">
	<div class="absolute inset-0 bg-grid-pattern opacity-20"></div>
	{#if mounted}
		{#each Array(20) as _, i}
			<div
				class="absolute w-px bg-linear-to-b from-transparent via-blue-500 to-transparent animate-meteor"
				style="
					left: {Math.random() * 100}%;
					top: -{Math.random() * 20}%;
					height: {100 + Math.random() * 200}px;
					animation-delay: {Math.random() * 5}s;
					animation-duration: {3 + Math.random() * 2}s;
				"
			></div>
		{/each}
	{/if}
</div>

<style>
	.bg-grid-pattern {
		background-image: 
			linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
			linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
		background-size: 50px 50px;
	}

	@keyframes meteor {
		0% {
			transform: translateY(0) translateX(0);
			opacity: 1;
		}
		70% {
			opacity: 1;
		}
		100% {
			transform: translateY(300px) translateX(-100px);
			opacity: 0;
		}
	}

	.animate-meteor {
		animation: meteor linear infinite;
	}
</style>
