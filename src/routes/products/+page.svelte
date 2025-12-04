<script lang="ts">
	import ProductCard from '$lib/components/ProductCard.svelte';
	import { products } from '$lib/data/products';
	import { Button } from '$lib/components/ui/button';

	let selectedCategory = 'All';
	let searchQuery = '';

	const categories = ['All', ...new Set(products.map(p => p.category))];

	$: filteredProducts = products.filter(product => {
		const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
		const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			product.description.toLowerCase().includes(searchQuery.toLowerCase());
		return matchesCategory && matchesSearch;
	});
</script>

<svelte:head>
	<title>Products - ShopHub</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
	<div class="mb-8">
		<h1 class="text-4xl font-bold text-gray-900 mb-4">Our Products</h1>
		<p class="text-xl text-gray-600">Browse our complete collection</p>
	</div>

	<!-- Search and Filter -->
	<div class="bg-white rounded-lg shadow-sm p-6 mb-8">
		<div class="flex flex-col md:flex-row gap-4">
			<div class="flex-1">
				<input
					type="text"
					bind:value={searchQuery}
					placeholder="Search products..."
					class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
				/>
			</div>
			<div class="flex flex-wrap gap-2">
				{#each categories as category}
					<Button
						onclick={() => selectedCategory = category}
						variant={selectedCategory === category ? 'default' : 'outline'}
					>
						{category}
					</Button>
				{/each}
			</div>
		</div>
	</div>

	<!-- Products Grid -->
	{#if filteredProducts.length > 0}
		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
			{#each filteredProducts as product (product.id)}
				<ProductCard {product} />
			{/each}
		</div>
	{:else}
		<div class="text-center py-16">
			<p class="text-xl text-gray-600">No products found matching your criteria</p>
		</div>
	{/if}
</div>
