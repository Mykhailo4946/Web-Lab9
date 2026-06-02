import { renderCard } from './Card.js';

// Отримує масив продуктів і рендерить список карток
export function renderCardList(products) {
    // map() проходить по масиву, викликає renderCard для кожного і з'єднує в один рядок
    const cardsHtml = products.map(product => renderCard(product)).join('');
    
    return `
        <div class="products-grid">
            ${cardsHtml}
        </div>
    `;
}