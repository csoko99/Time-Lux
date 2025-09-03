import { loadCart, saveCart, updateCartUI } from "./cart.js";

function renderCart() {
	const cart = loadCart();
	const container = document.getElementById("cart_items");
	const totalEl = document.getElementById("cart_total");

	container.innerHTML = "";

	if (cart.length === 0) {
		container.innerHTML = "<p>Your cart is empty.</p>";
		totalEl.textContent = "0";
		return;
	}

	let total = 0;

	cart.forEach(item => {
		const itemEl = document.createElement("div");
		itemEl.classList.add("cart_item");

		itemEl.innerHTML = `
      <img src="${item.image}" alt="${item.brand} ${item.model}">
      <div class="cart_item_info">
        <h3>${item.brand} – ${item.model}</h3>
        <p>Price: ${item.price} ${item.currency}</p>
        <p>Quantity: 
          <button class="decrease">-</button>
          <span>${item.qty}</span>
          <button class="increase">+</button>
        </p>
      </div>
      <button class="remove">Remove</button>
    `;

		total += item.price * item.qty;
		itemEl.querySelector(".increase").addEventListener("click", () => {
			item.qty++;
			saveCart(cart);
			renderCart();
		});

		itemEl.querySelector(".decrease").addEventListener("click", () => {
			if (item.qty > 1) {
				item.qty--;
			} else {
				const index = cart.findIndex(p => p.id === item.id);
				cart.splice(index, 1);
			}
			saveCart(cart);
			renderCart();
		});

		itemEl.querySelector(".remove").addEventListener("click", () => {
			const index = cart.findIndex(p => p.id === item.id);
			cart.splice(index, 1);
			saveCart(cart);
			renderCart();
			updateCartUI();
		});

		container.appendChild(itemEl);
	});

	totalEl.textContent = total.toFixed(2);
	updateCartUI();
}

document.addEventListener("DOMContentLoaded", renderCart);