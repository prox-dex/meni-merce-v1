<script lang="ts">
	import type { Product } from '$lib/types/product';
	import { Button } from '$lib/components/ui/button';
	import { cart } from '$lib/stores/cart';

	let { product }: { product: Product } = $props();

	function addToCart() {
		cart.addItem(product);
	}
</script>

<div class="group relative bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
	<a href="/products/{product.id}" class="block">
		<div class="aspect-square overflow-hidden bg-gray-100">
			<img
				src={product.image}
				alt={product.name}
				class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
			/>
		</div>
		<div class="p-4">
			<div class="text-sm text-gray-500 mb-1">{product.category}</div>
			<h3 class="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
			<p class="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>
			<div class="flex items-center justify-between">
				<span class="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
				<span class="text-sm text-gray-500">{product.stock} in stock</span>
			</div>
		</div>
	</a>
	<div class="p-4 pt-0">
		<Button onclick={addToCart} class="w-full">
			Add to Cart
		</Button>
	</div>
</div>
