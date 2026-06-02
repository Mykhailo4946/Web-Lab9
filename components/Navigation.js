export function renderNavigation() {
    return `
        <nav aria-label="Головна навігація">
            <a href="/" class="nav-link" data-link>Товари</a>
            <a href="/about" class="nav-link" data-link>Про компанію</a>
            <a href="/contact" class="nav-link" data-link>Зв'язок</a>
        </nav>
    `;
}