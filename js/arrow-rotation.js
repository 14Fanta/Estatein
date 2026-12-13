// The property inquiry form is only present on the properties page.
// Keep this module safe on pages that do not contain the form.
const field = document.querySelector('.property-inquiry__field')

if (field) {
	getComputedStyle(field, '::after')
}
