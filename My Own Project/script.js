let wordsData = JSON.parse(localStorage.getItem('kangaroo_cards')) || [];

const grid = document.getElementById('flashcards-grid');
const addBtn = document.getElementById('addBtn');

// 2. ОТРИСОВКА: Функция, которая превращает данные в HTML
function renderCards() {
    grid.innerHTML = ''; // Очищаем сетку перед отрисовкой

    wordsData.forEach((item, index) => {
        const cardHTML = `
            <div class="card-container">
                <div class="card" onclick="this.classList.toggle('is-flipped')">
                    <div class="front">
                        <p>${item.word}</p>
                        <span class="hint">click to flip</span>
                    </div>
                    <div class="back">
                        <p>${item.translation}</p>
                        <p class="example">"${item.example}"</p>
                        <!-- Кнопка удаления карточки -->
                        <button class="delete-btn" onclick="event.stopPropagation(); deleteCard(${index})">Delete</button>
                    </div>
                </div>
            </div>
        `;
        grid.insertAdjacentHTML('beforeend', cardHTML);
    });
}

// 3. ДОБАВЛЕНИЕ: Функция для кнопки "Add Flashcard"
addBtn.addEventListener('click', () => {
    const wordInput = document.getElementById('wordInput');
    const transInput = document.getElementById('translationInput');
    const exInput = document.getElementById('exampleInput');

    if (wordInput.value && transInput.value) {
        // Создаем новый объект со словом
        const newCard = {
            word: wordInput.value,
            translation: transInput.value,
            example: exInput.value || "No example provided."
        };

        // Добавляем в наш список
        wordsData.push(newCard);
        
        // СОХРАНЕНИЕ: Записываем обновленный список в память браузера
        localStorage.setItem('kangaroo_cards', JSON.stringify(wordsData));

        // Очищаем поля и перерисовываем
        wordInput.value = '';
        transInput.value = '';
        exInput.value = '';
        renderCards();
    } else {
        alert("Please fill in the Word and Translation!");
    }
});

// 4. УДАЛЕНИЕ: Функция для удаления карточки
function deleteCard(index) {
    wordsData.splice(index, 1); // Удаляем из массива по индексу
    localStorage.setItem('kangaroo_cards', JSON.stringify(wordsData)); // Обновляем память
    renderCards(); // Перерисовываем экран
}

// Запускаем отрисовку при открытии сайта
renderCards();