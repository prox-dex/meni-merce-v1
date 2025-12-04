export interface User {
	id: string;
	name: string;
	email: string;
	phone: string;
	avatar: string;
	joinedDate: string;
	address: {
		street: string;
		city: string;
		state: string;
		zipCode: string;
		country: string;
	};
}

export interface Order {
	id: string;
	date: string;
	status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
	total: number;
	items: {
		productName: string;
		quantity: number;
		price: number;
		image: string;
	}[];
}
