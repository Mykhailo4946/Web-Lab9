// utils/debounce.js
export function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        // Якщо функція викликається знову до закінчення delay, скасовуємо попередній таймер
        clearTimeout(timeoutId);
        // Встановлюємо новий таймер
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}