<script lang="ts">
	let { text = "Gradient Text", class: className = "" }: { text?: string; class?: string } = $props();
</script>

<span class="bg-clip-text text-transparent bg-linear-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient {className}">
	{text}
</span>

<style>
	@keyframes gradient {
		0%, 100% {
			background-position: 0% 50%;
		}
		50% {
			background-position: 100% 50%;
		}
	}

	.animate-gradient {
		background-size: 200% auto;
		animation: gradient 3s ease infinite;
	}
</style>
