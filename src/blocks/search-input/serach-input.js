export default () => {
    const $courses = document.getElementById('courses');
    const $searchInput = document.getElementById('search-input');
    const $sortMenu = document.getElementById('sort-menu');

    const handleInputChange = (e) => {
        const searchValue = e.target.value.toLowerCase();
        const $sortEl = $sortMenu.querySelector('.sort-menu__item.sort-menu__item_active');
        const sortValue = ($sortEl.dataset.value).toLowerCase();
        $courses.querySelectorAll('.courses__item').forEach(item => {
            const name = (item.querySelector('[data-name]').dataset.name).toLowerCase();
            const category = (item.querySelector('[data-category]').dataset.category).toLowerCase();
            if (sortValue !== 'all' && searchValue === '') {
                item.classList.toggle('courses__item_inactive', category !== sortValue);
            } else {
                item.classList.toggle('courses__item_inactive', !name.includes(searchValue.toLowerCase()));
            }
        });
    }
    $searchInput.addEventListener('input', handleInputChange)
}