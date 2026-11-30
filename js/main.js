import './header--fixed.js';
import './burger_menu.js';
import './header__banner.js';
import './slider-properties-home.js'
// import './header-menu.js';

// ===== Универсальные анимации появления + счётчики =====
document.addEventListener('DOMContentLoaded', () => {
	document.documentElement.classList.add('has-anim');

	// Кого анимируем: [селектор, направление]
	const config = [
		// hero (обе страницы)
		['.hero__content-title', 'up'],
		['.hero__content-desc', 'up'],
		['.hero__content-buttons_wrapper', 'up'],
		['.hero__content-item', 'up'],
		['.hero__services-card', 'up'],
		['.hero__img-us', 'up'],
		// заголовки секций
		['.our-journey__content', 'left'],
		['.achievements__content', 'left'],
		['.experience__content', 'left'],
		['.team__content', 'left'],
		['.clients-us__content', 'left'],
		['.properties__title', 'up'],
		['.clients_title', 'up'],
		['.faq__title', 'up'],
		['.footer__property-title', 'up'],
		// карточки и списки
		['.our-journey-item', 'up'],
		['.achievements__item', 'up'],
		['.experience__item', 'up'],
		['.team__section-item', 'up'],
		['.clients-us__card-post', 'up'],
		['.properties__cards-card', 'up'],
		['.clients__wrapper-comment', 'up'],
		['.faq__card-card', 'up'],
		// подписи и пагинация
		['.properties .wrapper', 'up'],
		['.clients .wrapper', 'up'],
		['.faq .wrapper', 'up'],
		['.footer__property-content', 'up'],
		['.cards-switch__wrapper', 'up'],
		['.slider-switch__wrapper', 'up']
	];

	const all = [];
	config.forEach(([selector, dir]) => {
		document.querySelectorAll(selector).forEach((el) => {
			el.classList.add('reveal', `reveal--${dir}`);
			all.push(el);
		});
	});

	// Каскад для однотипных карточек
	const cascadeGroups = [
		'.our-journey-item',
		'.achievements__item',
		'.experience__item',
		'.team__section-item',
		'.clients-us__card-post',
		'.properties__cards-card',
		'.clients__wrapper-comment',
		'.faq__card-card',
		'.hero__content-item'
	];

	cascadeGroups.forEach((sel) => {
		document.querySelectorAll(sel).forEach((card, i) => {
			card.style.setProperty('--reveal-delay', `${(i % 6) * 110}ms`);
		});
	});

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
	);

	all.forEach((el) => observer.observe(el));

	// Счётчики статистики (200+ / 10k+ / 16+)
	animateCounters();
});

function animateCounters() {
	const els = document.querySelectorAll('.hero__content-item__title');
	if (!els.length) return;

	const io = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				countUp(entry.target);
				io.unobserve(entry.target);
			});
		},
		{ threshold: 0.5 }
	);

	els.forEach((el) => io.observe(el));
}

function countUp(el) {
	const text = el.textContent.trim();
	const match = text.match(/^(\d+)(k)?\+?$/i);
	if (!match) return;

	const target = parseInt(match[1], 10);
	const suffix = (match[2] ? match[2].toLowerCase() : '') + (text.includes('+') ? '+' : '');
	const duration = 1400;
	const start = performance.now();

	function frame(now) {
		const p = Math.min((now - start) / duration, 1);
		const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
		el.textContent = Math.round(target * eased) + suffix;
		if (p < 1) requestAnimationFrame(frame);
	}
	requestAnimationFrame(frame);
}