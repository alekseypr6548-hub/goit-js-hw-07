// 1. Находим в DOM-дереве поле ввода по его уникальному атрибуту id="name-input"
// и сохраняем ссылку на этот HTML-элемент в переменную nameInput.
const nameInput = document.querySelector('#name-input');

// 2. Находим в DOM-дереве тег <span> по его id="name-output",
// куда мы будем динамически подставлять имя пользователя.
const nameOutput = document.querySelector('#name-output');

// 3. Вешаем слушатель события 'input' на поле ввода.
// Функция-обработчик (стрелочная функция) будет запускаться каждый раз,
// когда пользователь вводит, удаляет или вставляет текст в инпут.
// Параметр event — это объект события, содержащий всю информацию о произошедшем действии.
nameInput.addEventListener('input', event => {
  // 4. Получаем текущее текстовое значение из инпута через event.currentTarget.value
  // (event.currentTarget указывает именно на наш элемент nameInput).
  // Метод .trim() обрезает все случайные пробелы в начале и в конце строки
  // (например, "  Анна  " превратится в "Анна", а "   " — в пустую строку "").
  const trimmedValue = event.currentTarget.value.trim();

  // 5. Используем тернарный оператор (условие ? если_истина : если_ложь)
  // для обновления текста внутри <span> через свойство .textContent:
  // - Если очищенная строка пустая (trimmedValue === ''), подставляем 'Anonymous'.
  // - В противном случае подставляем само очищенное имя (trimmedValue).
  nameOutput.textContent = trimmedValue === '' ? 'Anonymous' : trimmedValue;
});
