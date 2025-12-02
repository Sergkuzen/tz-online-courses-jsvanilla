export default () => {
    const $courses = document.getElementById('courses');
    const $searchInput = document.getElementById('search-input');
    const $sortMenu = document.getElementById('sort-menu');

    const handleItemClick = (e) => {
        const $sortEl = e.currentTarget;
        const $prevSortEl = $sortMenu.querySelector('.sort-menu__item.sort-menu__item_active')
        $prevSortEl.classList.remove('sort-menu__item_active');
        $sortEl.classList.add('sort-menu__item_active');
        $searchInput.value = ''
        const sortValue = ($sortEl.dataset.value).toLowerCase();
        if (sortValue !== 'all') {
            $courses.querySelectorAll('.courses__item').forEach(item => {
                const category = (item.querySelector('[data-category]').dataset.category).toLowerCase();
                item.classList.toggle('courses__item_inactive', sortValue !== category);
            })
        } else {
            $courses.querySelectorAll('.courses__item').forEach(item => item.classList.remove('courses__item_inactive'));
        }
    }
    $sortMenu.querySelectorAll('.sort-menu__item').forEach(item => {
        item.addEventListener('click', handleItemClick);
    })
}