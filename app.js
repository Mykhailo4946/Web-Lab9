import { renderHeader } from './components/Header.js';
import { renderFooter } from './components/Footer.js';
import { initRouter } from './router/index.js';

// Коли HTML завантажився, малюємо статичні компоненти та запускаємо роутер
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('header-container').innerHTML = renderHeader();
    document.getElementById('footer-container').innerHTML = renderFooter();

    initRouter(); // Запуск навігації
});