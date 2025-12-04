import type { Product } from '$lib/types/product';

export const products: Product[] = [
	{
		id: '1',
		name: 'Wireless Headphones',
		description: 'Premium noise-canceling wireless headphones with 30-hour battery life',
		price: 299.99,
		image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
		category: 'Electronics',
		stock: 15
	},
	{
		id: '2',
		name: 'Smart Watch',
		description: 'Fitness tracking smartwatch with heart rate monitor and GPS',
		price: 399.99,
		image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
		category: 'Electronics',
		stock: 23
	},
	{
		id: '3',
		name: 'Laptop Backpack',
		description: 'Durable water-resistant backpack with padded laptop compartment',
		price: 79.99,
		image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
		category: 'Accessories',
		stock: 42
	},
	{
		id: '4',
		name: 'Mechanical Keyboard',
		description: 'RGB mechanical gaming keyboard with cherry MX switches',
		price: 149.99,
		image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&h=500&fit=crop',
		category: 'Electronics',
		stock: 18
	},
	{
		id: '5',
		name: 'Yoga Mat',
		description: 'Non-slip eco-friendly yoga mat with carrying strap',
		price: 34.99,
		image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop',
		category: 'Fitness',
		stock: 56
	},
	{
		id: '6',
		name: 'Coffee Maker',
		description: 'Programmable drip coffee maker with thermal carafe',
		price: 89.99,
		image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop',
		category: 'Home',
		stock: 31
	},
	{
		id: '7',
		name: 'Running Shoes',
		description: 'Lightweight breathable running shoes with cushioned sole',
		price: 129.99,
		image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
		category: 'Fashion',
		stock: 67
	},
	{
		id: '8',
		name: 'Desk Lamp',
		description: 'LED desk lamp with adjustable brightness and color temperature',
		price: 45.99,
		image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop',
		category: 'Home',
		stock: 28
	}
];
