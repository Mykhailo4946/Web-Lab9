import { fetchProducts } from '../services/api.js';
import { renderCardList } from '../components/CardList.js';
import { state } from '../store/state.js';

export async function renderHomePage(container) {
    container.innerHTML = `
        <h2 style="margin-bottom: 20px; color: #1e3c72;">Популярна техніка</h2>
        <div id="status" class="loading" aria-live="polite">Завантаження каталогу товарів...</div>
        <div id="home-content"></div>
    `;
    
    try {
        state.isLoading = true;
        const products = await fetchProducts();
        state.products = products;
        
        document.getElementById('status').style.display = 'none';
        document.getElementById('home-content').innerHTML = renderCardList(products);
    } catch (error) {
        document.getElementById('status').innerHTML = '<span style="color:red;" role="alert">Помилка завантаження каталогу.</span>';
        document.getElementById('status').classList.remove('loading');
    }
}