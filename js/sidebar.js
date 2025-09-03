import { updateCartUI } from './cart.js';

document.addEventListener("DOMContentLoaded", () => {
	updateCartUI();

	window.showSidebar = function() {
		const sidebar = document.querySelector('.sidebar')
		const svg = document.getElementById('hamburger')
		sidebar.style.display = 'flex'
		svg.style.display = 'none'
	}

	window.hideSidebar = function() {
		const sidebar = document.querySelector('.sidebar')
		const svg = document.getElementById('hamburger')
		sidebar.style.display = 'none'
		svg.style.display = 'flex'
	}
});