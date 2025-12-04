<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import CartSidebar from '$lib/components/CartSidebar.svelte';
	import { page } from '$app/stores';

	let { children } = $props();
	let cartOpen = $state(false);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav class="sticky top-0 z-30 bg-white border-b shadow-sm">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex justify-between items-center h-16">
			<div class="flex items-center gap-8">
				<a href="/" class="text-2xl font-bold text-gray-900">
					ShopHub
				</a>
				<div class="hidden md:flex gap-6">
					<a
						href="/"
						class="text-gray-700 hover:text-gray-900 transition-colors {$page.url.pathname === '/' ? 'font-semibold' : ''}"
					>
						Home
					</a>
					<a
						href="/products"
						class="text-gray-700 hover:text-gray-900 transition-colors {$page.url.pathname.startsWith('/products') ? 'font-semibold' : ''}"
					>
						Products
					</a>
				</div>
			</div>
			<CartSidebar bind:isOpen={cartOpen} />
		</div>
	</div>
</nav>

<main class="min-h-screen bg-gray-50">
	{@render children()}
</main>

<footer class="bg-gray-900 text-white py-8 mt-16">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
			<div>
				<h3 class="text-xl font-bold mb-4">ShopHub</h3>
				<p class="text-gray-400">Your one-stop shop for quality products</p>
			</div>
			<div>
				<h4 class="font-semibold mb-4">Quick Links</h4>
				<ul class="space-y-2 text-gray-400">
					<li><a href="/" class="hover:text-white">Home</a></li>
					<li><a href="/products" class="hover:text-white">Products</a></li>
				</ul>
			</div>
			<div>
				<h4 class="font-semibold mb-4">Contact</h4>
				<p class="text-gray-400">Email: info@shophub.com</p>
				<p class="text-gray-400">Phone: (555) 123-4567</p>
			</div>
		</div>
		<div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
			<p>&copy; 2025 ShopHub. All rights reserved.</p>
		</div>
	</div>
</footer>
