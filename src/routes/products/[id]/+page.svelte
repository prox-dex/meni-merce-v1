<script lang="ts">
	import type { Product } from '$lib/types/product';
	import { Button } from '$lib/components/ui/button';
	import { cart } from '$lib/stores/cart';
	import { ShoppingCart, Package, Truck, Shield } from 'lucide-svelte';

	let { data }: { data: { product: Product } } = $props();

	let product = $derived(data.product);

	let quantity = $state(1);
	let addedToCart = $state(false);

	function addToCart() {
		for (let i = 0; i < quantity; i++) {
			cart.addItem(product);
		}
		addedToCart = true;
		setTimeout(() => {
			addedToCart = false;
		}, 2000);
	}
</script>

<svelte:head>
	<title>{product.name} - ShopHub</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
	<!-- Breadcrumb -->
	<nav class="mb-8 text-sm">
		<ol class="flex items-center gap-2 text-gray-600">
			<li><a href="/" class="hover:text-gray-900">Home</a></li>
			<li>/</li>
			<li><a href="/products" class="hover:text-gray-900">Products</a></li>
			<li>/</li>
			<li class="text-gray-900 font-semibold">{product.name}</li>
		</ol>
	</nav>

	<div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
		<!-- Product Image -->
		<div class="bg-white rounded-lg shadow-md overflow-hidden">
			<img
				src={product.image}
				alt={product.name}
				class="w-full h-auto object-cover"
			/>
		</div>

		<!-- Product Details -->
		<div>
			<div class="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-4">
				{product.category}
			</div>
			<h1 class="text-4xl font-bold text-gray-900 mb-4">
				{product.name}
			</h1>
			<div class="flex items-baseline gap-4 mb-6">
				<span class="text-4xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
				<span class="text-lg text-gray-500">
					{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
				</span>
			</div>

			<p class="text-lg text-gray-700 mb-8 leading-relaxed">
				{product.description}
			</p>

			<!-- Quantity Selector -->
			<div class="mb-8">
				<div class="block text-sm font-semibold text-gray-900 mb-2">
					Quantity
				</div>
				<div class="flex items-center gap-4">
					<div class="flex items-center border border-gray-300 rounded-lg">
						<button
							onclick={() => quantity = Math.max(1, quantity - 1)}
							class="px-4 py-2 hover:bg-gray-100"
							aria-label="Decrease quantity"
						>
							−
						</button>
						<span class="px-6 py-2 font-semibold">{quantity}</span>
						<button
							onclick={() => quantity = Math.min(product.stock, quantity + 1)}
							class="px-4 py-2 hover:bg-gray-100"
							aria-label="Increase quantity"
						>
							+
						</button>
					</div>
					<Button
						onclick={addToCart}
						disabled={product.stock === 0 || addedToCart}
						size="lg"
						class="flex-1"
					>
						{#if addedToCart}
							Added to Cart! ✓
						{:else}
							<ShoppingCart class="w-5 h-5 mr-2" />
							Add to Cart
						{/if}
					</Button>
				</div>
			</div>

			<!-- Features -->
			<div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8 border-t">
				<div class="flex gap-3">
					<Package class="w-6 h-6 text-blue-600" />
					<div>
						<h3 class="font-semibold text-gray-900">Quality Guaranteed</h3>
						<p class="text-sm text-gray-600">Premium products only</p>
					</div>
				</div>
				<div class="flex gap-3">
					<Truck class="w-6 h-6 text-blue-600" />
					<div>
						<h3 class="font-semibold text-gray-900">Fast Delivery</h3>
						<p class="text-sm text-gray-600">2-3 business days</p>
					</div>
				</div>
				<div class="flex gap-3">
					<Shield class="w-6 h-6 text-blue-600" />
					<div>
						<h3 class="font-semibold text-gray-900">Secure Payment</h3>
						<p class="text-sm text-gray-600">100% protected</p>
					</div>
				</div>
				<div class="flex gap-3">
					<svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
					</svg>
					<div>
						<h3 class="font-semibold text-gray-900">Easy Returns</h3>
						<p class="text-sm text-gray-600">30-day guarantee</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>
