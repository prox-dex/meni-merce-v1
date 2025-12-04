<script lang="ts">
	import { cart } from '$lib/stores/cart';
	import { Button } from '$lib/components/ui/button';
	import { ShoppingCart, X, Plus, Minus } from 'lucide-svelte';
	import { fly } from 'svelte/transition';

	let { isOpen = $bindable(false) } = $props();

	let totalItems = $derived($cart.reduce((sum, item) => sum + item.quantity, 0));
	let totalPrice = $derived($cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0));

	function updateQuantity(productId: string, newQuantity: number) {
		cart.updateQuantity(productId, newQuantity);
	}

	function removeItem(productId: string) {
		cart.removeItem(productId);
	}
</script>

<div class="relative">
	<button
		onclick={() => (isOpen = !isOpen)}
		class="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
	>
		<ShoppingCart class="w-6 h-6" />
		{#if totalItems > 0}
			<span
				class="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
			>
				{totalItems}
			</span>
		{/if}
	</button>

	{#if isOpen}
		<div
			transition:fly={{ x: 300, duration: 300 }}
			class="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
		>
			<div class="flex items-center justify-between p-4 border-b">
				<h2 class="text-xl font-bold">Shopping Cart</h2>
				<button onclick={() => (isOpen = false)} class="p-2 hover:bg-gray-100 rounded-full">
					<X class="w-6 h-6" />
				</button>
			</div>

			<div class="flex-1 overflow-y-auto p-4">
				{#if $cart.length === 0}
					<div class="flex flex-col items-center justify-center h-full text-gray-400">
						<ShoppingCart class="w-16 h-16 mb-4" />
						<p class="text-lg">Your cart is empty</p>
					</div>
				{:else}
					<div class="space-y-4">
						{#each $cart as item (item.product.id)}
							<div class="flex gap-4 border-b pb-4">
								<img
									src={item.product.image}
									alt={item.product.name}
									class="w-20 h-20 object-cover rounded"
								/>
								<div class="flex-1">
									<h3 class="font-semibold text-sm">{item.product.name}</h3>
									<p class="text-gray-600 text-sm">${item.product.price.toFixed(2)}</p>
									<div class="flex items-center gap-2 mt-2">
										<button
											onclick={() => updateQuantity(item.product.id, item.quantity - 1)}
											class="p-1 hover:bg-gray-100 rounded"
										>
											<Minus class="w-4 h-4" />
										</button>
										<span class="w-8 text-center font-semibold">{item.quantity}</span>
										<button
											onclick={() => updateQuantity(item.product.id, item.quantity + 1)}
											class="p-1 hover:bg-gray-100 rounded"
										>
											<Plus class="w-4 h-4" />
										</button>
										<button
											onclick={() => removeItem(item.product.id)}
											class="ml-auto text-red-500 hover:text-red-700"
										>
											<X class="w-5 h-5" />
										</button>
									</div>
								</div>
							</div>
						{/each}
					</div>
				{/if}
			</div>

			{#if $cart.length > 0}
				<div class="border-t p-4 space-y-4">
					<div class="flex justify-between text-lg font-bold">
						<span>Total:</span>
						<span>${totalPrice.toFixed(2)}</span>
					</div>
					<Button class="w-full" size="lg">
						Checkout
					</Button>
				</div>
			{/if}
		</div>
	{/if}

	{#if isOpen}
		<button
			onclick={() => (isOpen = false)}
			onkeydown={(e) => e.key === 'Escape' && (isOpen = false)}
			class="fixed inset-0 z-40"
			aria-label="Close cart"
		></button>
	{/if}
</div>
