function animateCounters() {
	var e = document.querySelectorAll('.hero__content-item__title')
	if (e.length) {
		const t = new IntersectionObserver(
			e => {
				e.forEach(e => {
					e.isIntersecting && (countUp(e.target), t.unobserve(e.target))
				})
			},
			{ threshold: 0.5 },
		)
		e.forEach(e => t.observe(e))
	}
}
function countUp(n) {
	var e = n.textContent.trim(),
		t = e.match(/^(\d+)(k)?\+?$/i)
	if (t) {
		const o = parseInt(t[1], 10),
			c = (t[2] ? t[2].toLowerCase() : '') + (e.includes('+') ? '+' : ''),
			a = performance.now()
		requestAnimationFrame(function e(t) {
			var t = Math.min((t - a) / 1400, 1),
				r = 1 - Math.pow(1 - t, 3)
			;((n.textContent = Math.round(o * r) + c),
				t < 1 && requestAnimationFrame(e))
		})
	}
}
document.addEventListener('DOMContentLoaded', () => {
	document.documentElement.classList.add('has-anim')
	const r = []
	;[
		['.hero__content-title', 'up'],
		['.hero__content-desc', 'up'],
		['.hero__content-buttons_wrapper', 'up'],
		['.hero__content-item', 'up'],
		['.hero__services-card', 'up'],
		['.hero__img-us', 'up'],
		['.our-journey__content', 'left'],
		['.achievements__content', 'left'],
		['.experience__content', 'left'],
		['.team__content', 'left'],
		['.clients-us__content', 'left'],
		['.properties__title', 'up'],
		['.clients_title', 'up'],
		['.faq__title', 'up'],
		['.footer__property-title', 'up'],
		['.our-journey-item', 'up'],
		['.achievements__item', 'up'],
		['.experience__item', 'up'],
		['.team__section-item', 'up'],
		['.clients-us__card-post', 'up'],
		['.properties__cards-card', 'up'],
		['.clients__wrapper-comment', 'up'],
		['.faq__card-card', 'up'],
		['.properties .wrapper-text', 'up'],
		['.clients .wrapper-text', 'up'],
		['.faq .wrapper-text', 'up'],
		['.footer__property-content', 'up'],
		['.cards-switch__wrapper', 'up'],
		['.slider-switch__wrapper', 'up'],
	].forEach(([e, t]) => {
		document.querySelectorAll(e).forEach(e => {
			;(e.classList.add('reveal', 'reveal--' + t), r.push(e))
		})
	})
	;[
		'.our-journey-item',
		'.achievements__item',
		'.experience__item',
		'.team__section-item',
		'.clients-us__card-post',
		'.properties__cards-card',
		'.clients__wrapper-comment',
		'.faq__card-card',
		'.hero__content-item',
	].forEach(e => {
		document.querySelectorAll(e).forEach((e, t) => {
			e.style.setProperty('--reveal-delay', (t % 6) * 110 + 'ms')
		})
	})
	const t = new IntersectionObserver(
		e => {
			e.forEach(e => {
				e.isIntersecting &&
					(e.target.classList.add('is-visible'), t.unobserve(e.target))
			})
		},
		{ threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
	)
	;(r.forEach(e => t.observe(e)), animateCounters())
})
