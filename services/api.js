export async function fetchProducts() {
    try {
        const response = await fetch('https://dummyjson.com/products/category/smartphones');
        if (!response.ok) throw new Error(`Помилка HTTP: ${response.status}`);
        const data = await response.json();
        return data.products.slice(0, 8);
    } catch (error) {
        console.error('Помилка при завантаженні техніки:', error);
        throw error;
    }
}