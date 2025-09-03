export function loadCart() {
	return JSON.parse(localStorage.getItem("cart") || "[]");
}

export function saveCart(cart) {
	localStorage.setItem("cart", JSON.stringify(cart));
}

export function addToCart(watch) {
	let cart = loadCart();
	const existing = cart.find(item => item.id === watch.id);
	if (existing) {
		existing.qty += 1;
	} else {
		cart.push({
			id: watch.id,
			brand: watch.brand,
			model: watch.model,
			price: watch.price,
			currency: watch.currency,
			image: watch.image,
			qty: 1
		});
	}

	saveCart(cart);
	updateCartUI();
}

export function updateCartUI() {
	const cart = loadCart();
	const count = cart.reduce((sum, item) => sum + item.qty, 0);

	const cartCountEl = document.getElementById("cart_count");
	if (cartCountEl) {
		cartCountEl.textContent = count;
		cartCountEl.style.display = count > 0 ? "inline-block" : "none";
	}
}