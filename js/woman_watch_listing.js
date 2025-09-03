import { addToCart } from "./cart.js";

async function loadWatches() {
	try {
		const response = await fetch("woman_watches.json");
		const data = await response.json();
		const container = document.getElementById("watch_list");

		data.watches.forEach(watch => {
			const card = document.createElement("div");
			card.classList.add("watch_card");

			card.innerHTML = `
          <img src="${watch.image}" alt="${watch.brand} ${watch.model}">
          <h3>${watch.brand} – ${watch.model}</h3>
          <p>${watch.description}</p>
          <p class="price">${watch.price} ${watch.currency}</p>
          <div class="button_container">
            <button><span class="hover_underline_animation" >Add to Cart</span></button>
          </div>
        `;

			card.querySelector("button").addEventListener("click", () => {
				addToCart(watch);
			});

			container.appendChild(card);
		});
	} catch (error) {
		console.error("Error:", error);
	}
}

document.addEventListener("DOMContentLoaded", loadWatches);