import type { User, Order } from '$lib/types/user';

export const currentUser: User = {
	id: '1',
	name: 'Alex Johnson',
	email: 'alex.johnson@example.com',
	phone: '+1 (555) 123-4567',
	avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
	joinedDate: '2024-01-15',
	address: {
		street: '123 Main Street',
		city: 'San Francisco',
		state: 'CA',
		zipCode: '94102',
		country: 'United States'
	}
};

export const orders: Order[] = [
	{
		id: 'ORD-2024-001',
		date: '2024-11-28',
		status: 'delivered',
		total: 449.98,
		items: [
			{
				productName: 'Wireless Headphones',
				quantity: 1,
				price: 299.99,
				image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop'
			},
			{
				productName: 'Mechanical Keyboard',
				quantity: 1,
				price: 149.99,
				image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=100&h=100&fit=crop'
			}
		]
	},
	{
		id: 'ORD-2024-002',
		date: '2024-12-01',
		status: 'shipped',
		total: 399.99,
		items: [
			{
				productName: 'Smart Watch',
				quantity: 1,
				price: 399.99,
				image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop'
			}
		]
	},
	{
		id: 'ORD-2024-003',
		date: '2024-12-03',
		status: 'processing',
		total: 79.99,
		items: [
			{
				productName: 'Laptop Backpack',
				quantity: 1,
				price: 79.99,
				image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100&h=100&fit=crop'
			}
		]
	}
];
