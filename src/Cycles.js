/**
 * 1. Сумма четных чисел в диапазоне
 */
export function rangeSum(start, end) {
    let sum = 0;
    // Используем цикл for, включая границы (start и end)
    for (let i = start; i <= end; i++) {
        // Проверяем, является ли число четным
        if (i % 2 === 0) {
            sum += i;
        }
    }
    return sum;
}

/**
 * 2. Подсчет количества делений на 2
 */
export function iterationCount(a) {
    let count = 0;
    let currentValue = a;

    // Условие: пока результат больше 0.1
    while (currentValue > 0.1) {
        currentValue = currentValue / 2;
        count++;
    }

    return count;
}

/**
 * 3. Замена каждого третьего символа на подчеркивание
 */
export function symbolsReplace(message) {
    // Если строка пустая, возвращаем её же
    if (!message) return message;

    let result = '';
    let index = 0;

    // Используем do while
    do {
        // Нумерация символов с 1: 1, 2, 3 (заменяем), 4, 5, 6 (заменяем)
        if ((index + 1) % 3 === 0) {
            result += '_';
        } else {
            result += message[index];
        }
        index++;
    } while (index < message.length);

    return result;
}
