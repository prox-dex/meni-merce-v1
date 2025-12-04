import { writable } from 'svelte/store';
import type { CartItem, Product } from '$lib/types/product';

function createCartStore() {
	const { subscribe, set, update } = writable<CartItem[]>([]);

	return {
		subscribe,
		addItem: (product: Product) => {
			update(items => {
				const existingItem = items.find(item => item.product.id === product.id);
				if (existingItem) {
					return items.map(item =>
						item.product.id === product.id
							? { ...item, quantity: item.quantity + 1 }
							: item
					);
				}
				return [...items, { product, quantity: 1 }];
			});
		},
		removeItem: (productId: string) => {
			update(items => items.filter(item => item.product.id !== productId));
		},
		updateQuantity: (productId: string, quantity: number) => {
			update(items => {
				if (quantity <= 0) {
					return items.filter(item => item.product.id !== productId);
				}
				return items.map(item =>
					item.product.id === productId ? { ...item, quantity } : item
				);
			});
		},
		clear: () => set([])
	};
}

export const cart = createCartStore();
