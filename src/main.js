import "./main.scss";

import initSearch from './blocks/search-input/serach-input';
import initSortMenu from './blocks/sort-menu/sort-menu';

document.addEventListener('DOMContentLoaded', () => {
    initSearch();
    initSortMenu();
});