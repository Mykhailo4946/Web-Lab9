export function renderCard(product) {
    return `
        <div class="card">
            <img 
                src="${product.thumbnail}" 
                alt="${product.title}" 
                loading="lazy" 
                decoding="async"
                width="200" 
                height="200"
            >
            <h3>${product.title}</h3>
            <p class="price">$${product.price}</p>
        </div>
    `;
}