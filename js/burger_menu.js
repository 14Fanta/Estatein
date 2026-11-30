const nav = document.querySelector('.header_menu')
const navList = document.querySelector('.header_menu-list')
const contactBtn = document.querySelector('.header_btn-contact')
const crossMenu = document.querySelector('.burger_menu-icon__menu-cross')
const burgerMenu = document.querySelector('.burger_menu-icon__menu-burger')

function removeClass(name, nameClass) {
	name.classList.remove(nameClass)
}

document.addEventListener('click', ({ target }) => {
	if (target.matches('.burger_menu')) {
		nav.classList.toggle('header_menu--open')
		navList.classList.toggle('header_menu-list--open')
		contactBtn.classList.toggle('header_btn-contact--open')
		burgerMenu.classList.toggle('burger_menu-icon__menu-burger--close')
		crossMenu.classList.toggle('burger_menu-icon__menu-cross--open')
	} else if (!Boolean(target.closest('.burger_menu'))) {
		removeClass(nav, 'header_menu--open')
		removeClass(navList, 'header_menu-list--open')
		removeClass(contactBtn, 'header_btn-contact--open')
		removeClass(burgerMenu, 'burger_menu-icon__menu-burger--close')
		removeClass(crossMenu, 'burger_menu-icon__menu-cross--open')
	}
})
