
// =====================================
// 1. Создание массивов студентов и оценок
// =====================================

let students = [
    "Александр",
    "Мария",
    "Данияр",
    "Алина",
    "Руслан",
    "София",
    "Тимур",
    "Диана"
];

let grades = [85, 92, 45, 76, 60, 98, 35, 81];

// Проходной балл
let passingScore = 50;


// =====================================
// 2. Проверка первых и последних элементов
// =====================================

// Первый студент
console.log("Первый студент:", students[0]);
console.log("Его оценка:", grades[0]);

// Последний студент
let lastIndex = students.length - 1;

console.log("Последний студент:", students[lastIndex]);
console.log("Его оценка:", grades[lastIndex]);

// Количество студентов
console.log("Количество студентов:", students.length);


// =====================================
// 3. Вывод списка студентов через цикл for
// =====================================

function showJournal() {

    let result = "";

    result += `
        <table>
            <tr>
                <th>№</th>
                <th>Студент</th>
                <th>Оценка</th>
                <th>Статус</th>
            </tr>
    `;

    // Перебираем всех студентов
    for (let i = 0; i < students.length; i++) {

        let status;

        // Проверяем оценку студента
        if (grades[i] >= passingScore) {

            status = "Сдал";

        } else {

            status = "Не сдал";
        }

        // Добавляем строку в таблицу
        result += `
            <tr>
                <td>${i + 1}</td>
                <td>${students[i]}</td>
                <td>${grades[i]}</td>
                <td>${status}</td>
            </tr>
        `;

        console.log(
            "Студент:", students[i],
            "Оценка:", grades[i],
            "Статус:", status
        );
    }

    result += "</table>";

    document.getElementById("studentList").innerHTML = result;
}


// =====================================
// 4. Расчёт общей статистики через for
// =====================================

function calculateStatistics() {

    let totalScore = 0;

    let passedCount = 0;

    let failedCount = 0;

    // Перебираем оценки всех студентов
    for (let i = 0; i < grades.length; i++) {

        // Суммируем оценки
        totalScore += grades[i];

        // Проверяем успеваемость
        if (grades[i] >= passingScore) {

            passedCount++;

        } else {

            failedCount++;
        }
    }

    // Рассчитываем средний балл группы
    let averageScore = totalScore / grades.length;

    console.log("Общая сумма оценок:", totalScore);
    console.log("Средний балл группы:", averageScore);
    console.log("Количество сдавших:", passedCount);
    console.log("Количество не сдавших:", failedCount);

    // Вывод статистики на страницу
    document.getElementById("statistics").innerHTML = `

        <p><b>Всего студентов:</b> ${students.length}</p>

        <p><b>Сумма всех оценок:</b> ${totalScore}</p>

        <p><b>Средний балл группы:</b> ${averageScore.toFixed(2)}</p>

        <p><b>Количество сдавших:</b> ${passedCount}</p>

        <p><b>Количество не сдавших:</b> ${failedCount}</p>

        <p><b>Проходной балл:</b> ${passingScore}</p>

    `;

    return {
        totalScore,
        averageScore,
        passedCount,
        failedCount
    };
}


// =====================================
// 5. Поиск студента через цикл while
// =====================================

function searchStudent() {

    let studentNumber = Number(
        document.getElementById("studentNumber").value
    );

    let searchResult = document.getElementById("searchResult");

    // Проверка правильности номера
    if (
        document.getElementById("studentNumber").value.trim() === "" ||
        !Number.isInteger(studentNumber) ||
        studentNumber < 1 ||
        studentNumber > students.length
    ) {

        searchResult.innerHTML =
            "<p class='error'>Введите целый номер от 1 до " + students.length + "!</p>";

        return;
    }

    // Создаём счётчик
    let i = 0;

    let found = false;

    // Последовательно ищем студента
    while (i < students.length) {

        if (i === studentNumber - 1) {

            searchResult.innerHTML = `

                <p class="success">Студент найден!</p>

                <p><b>Номер:</b> ${i + 1}</p>

                <p><b>Имя:</b> ${students[i]}</p>

                <p><b>Оценка:</b> ${grades[i]}</p>

                <p><b>Статус:</b>
                    ${grades[i] >= passingScore ? "Сдал" : "Не сдал"}
                </p>

            `;

            console.log("Найден студент:", students[i]);

            found = true;

            // Завершаем цикл
            break;
        }

        i++;
    }

    if (!found) {

        searchResult.innerHTML =
            "<p class='error'>Студент не найден!</p>";
    }
}


// =====================================
// 6. Поиск первой неудовлетворительной оценки
// =====================================

function findFirstFailedStudent() {

    let result = "";

    let found = false;

    // Перебираем оценки
    for (let i = 0; i < grades.length; i++) {

        // Проверяем, меньше ли оценка проходного балла
        if (grades[i] < passingScore) {

            result = `

                <p class="error">Найдена первая неудовлетворительная оценка!</p>

                <p><b>Студент:</b> ${students[i]}</p>

                <p><b>Оценка:</b> ${grades[i]}</p>

            `;

            console.log(
                "Первая неудовлетворительная оценка:",
                students[i],
                grades[i]
            );

            found = true;

            // Останавливаем цикл после первого совпадения
            break;
        }
    }

    // Если неудовлетворительных оценок нет
    if (!found) {

        result = "<p class='success'>Неудовлетворительных оценок нет!</p>";

        console.log("Все студенты сдали предмет.");
    }

    document.getElementById("firstFailed").innerHTML = result;
}


// =====================================
// 7. Список сдавших студентов через continue
// =====================================

function showPassedStudents() {

    let result = "";

    let count = 0;

    // Перебираем всех студентов
    for (let i = 0; i < students.length; i++) {

        // Пропускаем студентов с оценкой ниже 50
        if (grades[i] < passingScore) {

            continue;
        }

        // Добавляем только сдавших студентов
        result += `

            <p>
                <b>${++count}.</b>
                ${students[i]} — ${grades[i]} баллов
            </p>

        `;

        console.log("Сдал предмет:", students[i]);
    }

    if (count === 0) {

        result = "<p>Пока нет студентов, сдавших предмет.</p>";
    }

    document.getElementById("passedStudents").innerHTML = result;
}


// =====================================
// 8. Исправление оценки через do...while
// =====================================

function correctGrade() {

    let failedIndex = -1;

    // Находим первого студента с оценкой ниже 50
    for (let i = 0; i < grades.length; i++) {

        if (grades[i] < passingScore) {

            failedIndex = i;

            break;
        }
    }

    let correctionResult = document.getElementById("correctionResult");

    // Если задолженностей нет
    if (failedIndex === -1) {

        correctionResult.innerHTML =
            "<p class='success'>Нет оценок, требующих исправления!</p>";

        return;
    }

    console.log("Исправление оценки студента:", students[failedIndex]);

    let newGrade;

    let input;

    let cancelled = false;

    // Запрашиваем новую оценку
    do {

        input = prompt(
            "Студент: " + students[failedIndex] +
            "\nСтарая оценка: " + grades[failedIndex] +
            "\nВведите новую оценку от 0 до 100:"
        );

        // Проверка отмены ввода
        if (input === null) {

            cancelled = true;

            break;
        }

        input = input.trim();

        newGrade = Number(input);

        // Проверка правильности оценки
        if (
            input === "" ||
            Number.isNaN(newGrade) ||
            newGrade < 0 ||
            newGrade > 100
        ) {

            alert("Ошибка! Введите число от 0 до 100.");

        }

    } while (
        input === "" ||
        Number.isNaN(newGrade) ||
        newGrade < 0 ||
        newGrade > 100
    );

    // Если пользователь отменил ввод
    if (cancelled) {

        correctionResult.innerHTML =
            "<p class='error'>Исправление оценки отменено.</p>";

        return;
    }

    // Заменяем старую оценку новой
    let oldGrade = grades[failedIndex];

    grades[failedIndex] = newGrade;

    correctionResult.innerHTML = `

        <p class="success">Оценка успешно изменена!</p>

        <p><b>Студент:</b> ${students[failedIndex]}</p>

        <p><b>Старая оценка:</b> ${oldGrade}</p>

        <p><b>Новая оценка:</b> ${newGrade}</p>

    `;

    console.log("Старая оценка:", oldGrade);
    console.log("Новая оценка:", newGrade);

    // Обновляем все результаты после исправления
    showJournal();

    calculateStatistics();

    findFirstFailedStudent();

    showPassedStudents();

    console.log("Статистика обновлена после исправления!");
}


// =====================================
// 9. Обработка кнопок
// =====================================

// Кнопка показа журнала
document.getElementById("showButton").addEventListener("click", function() {

    showJournal();

});

// Кнопка расчёта статистики
document.getElementById("statsButton").addEventListener("click", function() {

    calculateStatistics();

});

// Кнопка поиска студента
document.getElementById("searchButton").addEventListener("click", function() {

    searchStudent();

});

// Кнопка исправления оценки
document.getElementById("correctButton").addEventListener("click", function() {

    correctGrade();

});


// =====================================
// 10. Первоначальный запуск программы
// =====================================

// Показываем журнал
showJournal();

// Рассчитываем статистику
calculateStatistics();

// Ищем первую неудовлетворительную оценку
findFirstFailedStudent();

// Выводим список сдавших студентов
showPassedStudents();

console.log("Электронный журнал успешно запущен!");
