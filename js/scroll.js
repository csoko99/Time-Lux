const faders = document.querySelectorAll('.fade_up');

const observer = new IntersectionObserver(entries => {
	entries.forEach(entry => {
		if (entry.isIntersecting) {
			entry.target.classList.add('visible');
			observer.unobserve(entry.target);
		}
	});
}, {
	threshold: 0.2
});

faders.forEach(el => observer.observe(el));