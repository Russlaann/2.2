// Находим элементы на странице
const resultBox = document.getElementById('result');
const btnPlus = document.getElementById('btnPlus');
const btnMinus = document.getElementById('btnMinus');
const messageBox = document.getElementById('messageBox');

// Начальное значение счетчика
let count = 0;

// Функция обновления интерфейса
function updateUI() {
    // 1. Выводим текущее значение
    resultBox.textContent = count;

    // 2. Меняем фон окна результата в зависимости от числа
    if (count > 0) {
        resultBox.style.backgroundColor = 'yellow';
    } else if (count < 0) {
        resultBox.style.backgroundColor = 'green';
    } else {
        resultBox.style.backgroundColor = 'red';
    }

    // 3. Блокируем или разблокируем кнопки на значениях 10 и -10
    btnPlus.disabled = (count === 10);
    btnMinus.disabled = (count === -10);

    // 4. Показываем сообщение при достижении экстремальных значений
    if (count === 10 || count === -10) {
        messageBox.textContent = 'вы достигли экстремального значения';
    } else {
        messageBox.textContent = '';
    }
}

// Слушатель для кнопки "Плюс"
btnPlus.addEventListener('click', () => {
    if (count < 10) {
        count++;
        updateUI();
    }
});

// Слушатель для кнопки "Минус"
btnMinus.addEventListener('click', () => {
    if (count > -10) {
        count--;
        updateUI();
    }
});

// Инициализируем начальное состояние при загрузке страницы
updateUI();
