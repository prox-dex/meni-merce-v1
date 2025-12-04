<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { products } from '$lib/data/products';
	import ProductCard from '$lib/components/ProductCard.svelte';
	import BackgroundEffects from '$lib/components/BackgroundEffects.svelte';
	import GradientText from '$lib/components/GradientText.svelte';
	import TextRotator from '$lib/components/TextRotator.svelte';
	import FadeInView from '$lib/components/FadeInView.svelte';
	import { Sparkles, Zap } from 'lucide-svelte';

	const featuredProducts = products.slice(0, 4);
	const rotatingWords = ['Amazing', 'Premium', 'Exclusive', 'Quality'];
</script>

<svelte:head>
	<title>ShopHub - Quality Products at Great Prices</title>
</svelte:head>

<!-- Hero Section -->
<section class="relative bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 text-white py-32 overflow-hidden">
	<BackgroundEffects />
	
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
		<div class="text-center">
			<FadeInView delay={100}>
				<div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
					<Sparkles class="w-4 h-4 text-yellow-400" />
					<span class="text-sm font-medium">New Arrivals Every Week</span>
				</div>
			</FadeInView>

			<FadeInView delay={200}>
				<h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight">
					Discover <TextRotator words={rotatingWords} class="text-blue-400" />
					<br />
					<GradientText text="Products" class="text-6xl md:text-8xl" />
				</h1>
			</FadeInView>

			<FadeInView delay={300}>
				<p class="text-xl md:text-2xl mb-10 text-gray-300 max-w-3xl mx-auto">
					Shop the latest trends with unbeatable prices and exceptional quality. 
					Your perfect product is just a click away.
				</p>
			</FadeInView>

			<FadeInView delay={400}>
				<div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
					<Button href="/products" size="lg" class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg group">
						<Zap class="w-5 h-5 mr-2 group-hover:animate-pulse" />
						Shop Now
					</Button>
					<Button href="/products" variant="outline" size="lg" class="border-white/30 text-blue-400 hover:bg-white/10 px-8 py-6 text-lg">
						Browse Collection
					</Button>
				</div>
			</FadeInView>

			<!-- Stats -->
			<FadeInView delay={500}>
				<div class="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
					<div class="text-center">
						<div class="text-4xl font-bold text-blue-400 mb-2">10K+</div>
						<div class="text-sm text-gray-400">Happy Customers</div>
					</div>
					<div class="text-center">
						<div class="text-4xl font-bold text-purple-400 mb-2">500+</div>
						<div class="text-sm text-gray-400">Products</div>
					</div>
					<div class="text-center">
						<div class="text-4xl font-bold text-pink-400 mb-2">4.9★</div>
						<div class="text-sm text-gray-400">Rating</div>
					</div>
				</div>
			</FadeInView>
		</div>
	</div>

	<!-- Decorative Gradient Blobs -->
	<div class="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
	<div class="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s;"></div>
</section>

<!-- Features Section -->
<section class="py-20 bg-linear-to-b from-gray-50 to-white">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<h2 class="text-4xl font-bold text-gray-900 mb-4">Why Choose ShopHub?</h2>
			<p class="text-xl text-gray-600">Experience shopping like never before</p>
		</div>
		<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
			<div class="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
				<div class="absolute inset-0 bg-linear-to-br from-blue-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
				<div class="relative">
					<div class="bg-linear-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
						<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
						</svg>
					</div>
					<h3 class="text-xl font-bold mb-3 text-gray-900">Quality Products</h3>
					<p class="text-gray-600 leading-relaxed">Carefully selected items from trusted brands with verified quality standards</p>
				</div>
			</div>
			<div class="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
				<div class="absolute inset-0 bg-linear-to-br from-green-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
				<div class="relative">
					<div class="bg-linear-to-br from-green-500 to-green-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
						<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
						</svg>
					</div>
					<h3 class="text-xl font-bold mb-3 text-gray-900">Fast Shipping</h3>
					<p class="text-gray-600 leading-relaxed">Get your orders delivered quickly and safely with real-time tracking</p>
				</div>
			</div>
			<div class="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
				<div class="absolute inset-0 bg-linear-to-br from-purple-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
				<div class="relative">
					<div class="bg-linear-to-br from-purple-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
						<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
						</svg>
					</div>
					<h3 class="text-xl font-bold mb-3 text-gray-900">Best Prices</h3>
					<p class="text-gray-600 leading-relaxed">Competitive prices with regular discounts and exclusive member deals</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Featured Products Section -->
<section class="py-16 bg-white">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
				Featured Products
			</h2>
			<p class="text-xl text-gray-600">Check out our most popular items</p>
		</div>
		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
			{#each featuredProducts as product (product.id)}
				<ProductCard {product} />
			{/each}
		</div>
		<div class="text-center mt-12">
			<Button href="/products" variant="outline" size="lg">
				View All Products
			</Button>
		</div>
	</div>
</section>

<!-- CTA Section -->
<section class="py-16 bg-gray-900 text-white">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
		<h2 class="text-3xl md:text-4xl font-bold mb-4">
			Ready to start shopping?
		</h2>
		<p class="text-xl text-gray-300 mb-8">
			Join thousands of satisfied customers today
		</p>
		<Button href="/products" size="lg" class="bg-white text-gray-900 hover:bg-gray-100">
			Browse Products
		</Button>
	</div>
</section>
