<script lang="ts">
	import { Button } from "$lib/components/ui/button/index.js";
	import { currentUser, orders } from '$lib/data/user';
	import { User, Mail, Phone, MapPin, Package, Calendar, ChevronRight, Settings, Heart, CreditCard } from 'lucide-svelte';

	let activeTab = $state('profile');

	function getStatusColor(status: string) {
		const colors = {
			pending: 'bg-yellow-100 text-yellow-800',
			processing: 'bg-blue-100 text-blue-800',
			shipped: 'bg-purple-100 text-purple-800',
			delivered: 'bg-green-100 text-green-800',
			cancelled: 'bg-red-100 text-red-800'
		};
		return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
	}

	function formatDate(dateString: string) {
		return new Date(dateString).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>My Account - ShopHub</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 py-8">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Page Header -->
		<div class="mb-8">
			<h1 class="text-3xl font-bold text-gray-900">My Account</h1>
			<p class="text-gray-600 mt-2">Manage your profile and orders</p>
		</div>

		<div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
			<!-- Sidebar -->
			<div class="lg:col-span-1">
				<div class="bg-white rounded-lg shadow-sm p-6">
					<!-- User Avatar & Name -->
					<div class="text-center mb-6">
						<img
							src={currentUser.avatar}
							alt={currentUser.name}
							class="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-gray-100"
						/>
						<h2 class="text-xl font-bold text-gray-900">{currentUser.name}</h2>
						<p class="text-sm text-gray-600">{currentUser.email}</p>
					</div>

					<!-- Navigation Menu -->
					<nav class="space-y-2">
						<button
							onclick={() => activeTab = 'profile'}
							class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors {activeTab === 'profile' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}"
						>
							<User class="w-5 h-5" />
							<span class="font-medium">Profile</span>
						</button>
						<button
							onclick={() => activeTab = 'orders'}
							class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors {activeTab === 'orders' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}"
						>
							<Package class="w-5 h-5" />
							<span class="font-medium">Orders</span>
						</button>
						<button
							onclick={() => activeTab = 'wishlist'}
							class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors {activeTab === 'wishlist' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}"
						>
							<Heart class="w-5 h-5" />
							<span class="font-medium">Wishlist</span>
						</button>
						<button
							onclick={() => activeTab = 'payment'}
							class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors {activeTab === 'payment' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}"
						>
							<CreditCard class="w-5 h-5" />
							<span class="font-medium">Payment Methods</span>
						</button>
						<button
							onclick={() => activeTab = 'settings'}
							class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors {activeTab === 'settings' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}"
						>
							<Settings class="w-5 h-5" />
							<span class="font-medium">Settings</span>
						</button>
					</nav>
				</div>
			</div>

			<!-- Main Content -->
			<div class="lg:col-span-3">
				{#if activeTab === 'profile'}
					<!-- Profile Tab -->
					<div class="bg-white rounded-lg shadow-sm p-6">
						<div class="flex items-center justify-between mb-6">
							<h2 class="text-2xl font-bold text-gray-900">Profile Information</h2>
							<Button variant="outline">
								<Settings class="w-4 h-4 mr-2" />
								Edit Profile
							</Button>
						</div>

						<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
							<!-- Personal Info -->
							<div class="space-y-4">
							<div>
								<div class="text-sm font-semibold text-gray-600 block mb-1">Full Name</div>
								<div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
										<User class="w-5 h-5 text-gray-400" />
										<span class="text-gray-900">{currentUser.name}</span>
									</div>
								</div>
							<div>
								<div class="text-sm font-semibold text-gray-600 block mb-1">Email Address</div>
								<div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
										<Mail class="w-5 h-5 text-gray-400" />
										<span class="text-gray-900">{currentUser.email}</span>
									</div>
								</div>
							<div>
								<div class="text-sm font-semibold text-gray-600 block mb-1">Phone Number</div>
								<div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
										<Phone class="w-5 h-5 text-gray-400" />
										<span class="text-gray-900">{currentUser.phone}</span>
									</div>
								</div>
							<div>
								<div class="text-sm font-semibold text-gray-600 block mb-1">Member Since</div>
								<div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
										<Calendar class="w-5 h-5 text-gray-400" />
										<span class="text-gray-900">{formatDate(currentUser.joinedDate)}</span>
									</div>
								</div>
							</div>

						<!-- Address Info -->
						<div>
							<div class="text-sm font-semibold text-gray-600 block mb-3">Shipping Address</div>
							<div class="p-4 bg-gray-50 rounded-lg">
									<div class="flex items-start gap-3 mb-3">
										<MapPin class="w-5 h-5 text-gray-400 mt-1" />
										<div class="flex-1">
											<p class="text-gray-900 font-medium">{currentUser.address.street}</p>
											<p class="text-gray-700">
												{currentUser.address.city}, {currentUser.address.state} {currentUser.address.zipCode}
											</p>
											<p class="text-gray-700">{currentUser.address.country}</p>
										</div>
									</div>
									<Button variant="outline" size="sm" class="w-full mt-2">
										Update Address
									</Button>
								</div>
							</div>
						</div>

						<!-- Stats -->
						<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-8 border-t">
							<div class="text-center p-4 bg-blue-50 rounded-lg">
								<div class="text-3xl font-bold text-blue-600">{orders.length}</div>
								<div class="text-sm text-gray-600 mt-1">Total Orders</div>
							</div>
							<div class="text-center p-4 bg-green-50 rounded-lg">
								<div class="text-3xl font-bold text-green-600">
									${orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}
								</div>
								<div class="text-sm text-gray-600 mt-1">Total Spent</div>
							</div>
							<div class="text-center p-4 bg-purple-50 rounded-lg">
								<div class="text-3xl font-bold text-purple-600">0</div>
								<div class="text-sm text-gray-600 mt-1">Wishlist Items</div>
							</div>
						</div>
					</div>

				{:else if activeTab === 'orders'}
					<!-- Orders Tab -->
					<div class="bg-white rounded-lg shadow-sm p-6">
						<h2 class="text-2xl font-bold text-gray-900 mb-6">Order History</h2>

						<div class="space-y-4">
							{#each orders as order (order.id)}
								<div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
									<!-- Order Header -->
									<div class="flex flex-wrap items-center justify-between mb-4 gap-4">
										<div>
											<h3 class="text-lg font-semibold text-gray-900">Order {order.id}</h3>
											<p class="text-sm text-gray-600">{formatDate(order.date)}</p>
										</div>
										<div class="flex items-center gap-3">
											<span class="px-3 py-1 rounded-full text-sm font-semibold {getStatusColor(order.status)}">
												{order.status.charAt(0).toUpperCase() + order.status.slice(1)}
											</span>
											<span class="text-lg font-bold text-gray-900">${order.total.toFixed(2)}</span>
										</div>
									</div>

									<!-- Order Items -->
									<div class="space-y-3 mb-4">
										{#each order.items as item}
											<div class="flex items-center gap-4">
												<img
													src={item.image}
													alt={item.productName}
													class="w-16 h-16 object-cover rounded"
												/>
												<div class="flex-1">
													<p class="font-medium text-gray-900">{item.productName}</p>
													<p class="text-sm text-gray-600">Quantity: {item.quantity}</p>
												</div>
												<p class="font-semibold text-gray-900">${item.price.toFixed(2)}</p>
											</div>
										{/each}
									</div>

									<!-- Order Actions -->
									<div class="flex gap-3 pt-4 border-t">
										<Button variant="outline" size="sm">
											View Details
											<ChevronRight class="w-4 h-4 ml-1" />
										</Button>
										{#if order.status === 'delivered'}
											<Button variant="outline" size="sm">
												Order Again
											</Button>
										{/if}
									</div>
								</div>
							{/each}
						</div>
					</div>

				{:else if activeTab === 'wishlist'}
					<!-- Wishlist Tab -->
					<div class="bg-white rounded-lg shadow-sm p-6">
						<h2 class="text-2xl font-bold text-gray-900 mb-6">My Wishlist</h2>
						<div class="flex flex-col items-center justify-center py-16 text-center">
							<Heart class="w-16 h-16 text-gray-300 mb-4" />
							<h3 class="text-xl font-semibold text-gray-900 mb-2">Your wishlist is empty</h3>
							<p class="text-gray-600 mb-6">Save your favorite items for later!</p>
							<Button href="/products">
								Browse Products
							</Button>
						</div>
					</div>

				{:else if activeTab === 'payment'}
					<!-- Payment Methods Tab -->
					<div class="bg-white rounded-lg shadow-sm p-6">
						<div class="flex items-center justify-between mb-6">
							<h2 class="text-2xl font-bold text-gray-900">Payment Methods</h2>
							<Button>
								<CreditCard class="w-4 h-4 mr-2" />
								Add New Card
							</Button>
						</div>
						<div class="flex flex-col items-center justify-center py-16 text-center">
							<CreditCard class="w-16 h-16 text-gray-300 mb-4" />
							<h3 class="text-xl font-semibold text-gray-900 mb-2">No payment methods saved</h3>
							<p class="text-gray-600">Add a payment method for faster checkout</p>
						</div>
					</div>

				{:else if activeTab === 'settings'}
					<!-- Settings Tab -->
					<div class="bg-white rounded-lg shadow-sm p-6">
						<h2 class="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
						
						<div class="space-y-6">
							<!-- Security Section -->
							<div>
								<h3 class="text-lg font-semibold text-gray-900 mb-4">Security</h3>
								<div class="space-y-3">
									<div class="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
										<div>
											<p class="font-medium text-gray-900">Password</p>
											<p class="text-sm text-gray-600">Last changed 3 months ago</p>
										</div>
										<Button variant="outline" size="sm">Change Password</Button>
									</div>
									<div class="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
										<div>
											<p class="font-medium text-gray-900">Two-Factor Authentication</p>
											<p class="text-sm text-gray-600">Add an extra layer of security</p>
										</div>
										<Button variant="outline" size="sm">Enable</Button>
									</div>
								</div>
							</div>

							<!-- Notifications Section -->
							<div>
								<h3 class="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
								<div class="space-y-3">
									<label class="flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
										<div>
											<p class="font-medium text-gray-900">Order Updates</p>
											<p class="text-sm text-gray-600">Receive updates about your orders</p>
										</div>
										<input type="checkbox" checked class="w-5 h-5" />
									</label>
									<label class="flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
										<div>
											<p class="font-medium text-gray-900">Promotional Emails</p>
											<p class="text-sm text-gray-600">Get notified about sales and new products</p>
										</div>
										<input type="checkbox" checked class="w-5 h-5" />
									</label>
									<label class="flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
										<div>
											<p class="font-medium text-gray-900">Newsletter</p>
											<p class="text-sm text-gray-600">Weekly newsletter with tips and updates</p>
										</div>
										<input type="checkbox" class="w-5 h-5" />
									</label>
								</div>
							</div>

							<!-- Danger Zone -->
							<div>
								<h3 class="text-lg font-semibold text-red-600 mb-4">Danger Zone</h3>
								<div class="border border-red-200 rounded-lg p-4 bg-red-50">
									<p class="font-medium text-gray-900 mb-2">Delete Account</p>
									<p class="text-sm text-gray-600 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
									<Button variant="outline" class="text-red-600 border-red-300 hover:bg-red-100">
										Delete Account
									</Button>
								</div>
							</div>
						</div>
					</div>
				{/if}
			</div>
		</div>
	</div>
</div>