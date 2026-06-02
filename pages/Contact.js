import { state } from '../store/state.js';
import { debounce } from '../utils/debounce.js';

export function renderContactPage(container) {
    container.innerHTML = `
        <h2 style="margin-bottom: 20px; color: #1e3c72;">Зворотний зв'язок</h2>
        <form id="contactForm">
            <label for="name">Ім'я:</label>
            <input type="text" id="name" aria-describedby="nameError" aria-invalid="false" placeholder="Введіть ваше ім'я">
            <span id="nameError" class="error-msg" role="alert">Ім'я повинно містити мінімум 2 символи</span>

            <label for="email">Email:</label>
            <input type="text" id="email" aria-describedby="emailError" aria-invalid="false" placeholder="example@mail.com">
            <span id="emailError" class="error-msg" role="alert">Введіть коректний email з символом @</span>

            <label for="message">Повідомлення:</label>
            <textarea id="message" rows="4" aria-describedby="msgError" aria-invalid="false" placeholder="Текст вашого звернення..."></textarea>
            <span id="msgError" class="error-msg" role="alert">Повідомлення не може бути порожнім</span>

            <button type="submit">Надіслати звернення</button>
        </form>
        <div id="successMessage" aria-live="polite" style="margin-top: 20px; color: #27ae60; font-weight: bold;"></div>
    `;
    attachFormLogic();
}

function attachFormLogic() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const msgInput = document.getElementById('message');

    const handleInput = debounce((errorId, inputElement) => {
        document.getElementById(errorId).classList.remove('active');
        inputElement.setAttribute('aria-invalid', 'false'); // Знімаємо статус помилки
    }, 300); 

    nameInput.addEventListener('input', () => handleInput('nameError', nameInput));
    emailInput.addEventListener('input', () => handleInput('emailError', emailInput));
    msgInput.addEventListener('input', () => handleInput('msgError', msgInput));

    form.addEventListener('submit', (e) => {
        e.preventDefault(); 
        let isValid = true;

        if (nameInput.value.trim().length < 2) { 
            document.getElementById('nameError').classList.add('active'); 
            nameInput.setAttribute('aria-invalid', 'true'); // Встановлюємо статус помилки для диктора
            isValid = false; 
        }
        if (!emailInput.value.includes('@')) { 
            document.getElementById('emailError').classList.add('active'); 
            emailInput.setAttribute('aria-invalid', 'true');
            isValid = false; 
        }
        if (msgInput.value.trim() === '') { 
            document.getElementById('msgError').classList.add('active'); 
            msgInput.setAttribute('aria-invalid', 'true');
            isValid = false; 
        }

        if (isValid) {
            state.formData = { name: nameInput.value, email: emailInput.value, message: msgInput.value };
            document.getElementById('successMessage').innerText = `Дякуємо, ${state.formData.name}! Ваше звернення прийнято.`;
            form.reset();
        }
    });
}