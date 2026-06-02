import { renderHomePage } from '../pages/Home.js';
import { renderAboutPage } from '../pages/About.js';
import { renderContactPage } from '../pages/Contact.js';
import { state } from '../store/state.js';

const mainContainer = document.getElementById('main-container');

export function renderPage(path) {
    state.currentPage = path;
    mainContainer.innerHTML = ''; // Очищаємо контейнер

    if (path === '/' || path === '/index.html') {
        renderHomePage(mainContainer);
    } else if (path === '/about') {
        renderAboutPage(mainContainer);
    } else if (path === '/contact') {
        renderContactPage(mainContainer);
    } else {
        mainContainer.innerHTML = `<h2>404 - Сторінку не знайдено</h2>`;
    }
}

export function navigateTo(url) {
    history.pushState(null, null, url);
    renderPage(url);
}

export function initRouter() {
    document.body.addEventListener('click', e => {
        if (e.target.matches('[data-link]')) {
            e.preventDefault();
            navigateTo(e.target.getAttribute('href'));
        }
    });

    window.addEventListener('popstate', () => {
        renderPage(location.pathname);
    });

    renderPage(location.pathname); // Перший рендер при завантаженні
}