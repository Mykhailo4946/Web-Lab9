import { renderNavigation } from './Navigation.js';

export function renderHeader() {
    // Вбудовуємо компонент навігації всередину хедера
    return `
        <div class="header-container">
            <h1>TechShop</h1>
            <p class="subtitle">Ваш провідник у світ технологій</p>
        </div>
        ${renderNavigation()}
    `;
}