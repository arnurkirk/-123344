// =====================================
// 1. Массив студентов
// =====================================

let students = [
    { name: "Александр", grade: 85 },
    { name: "Мария", grade: 92 },
    { name: "Данияр", grade: 45 },
    { name: "Алина", grade: 76 },
    { name: "Руслан", grade: 60 }
];


// =====================================
// 2. Получение HTML-элементов
// =====================================

const studentList = document.getElementById("studentList");
const result = document.getElementById("result");
const notification = document.getElementById("notification");

const studentName = document.getElementById("studentName");
const studentGrade = document.getElementById("studentGrade");
const searchInput = document.getElementById("searchInput");


// =====================================
// 3. Вывод сообщения
// =====================================

function showMessage(message) {
    notification.textContent = message;
}


// =====================================
// 4. Отображение студентов
// Исправлена ошибка условия цикла
// =====================================

function showStudents() {
    let output = "";

    // i < students.length — правильное условие
    for (let i = 0; i < students.length; i++) {
        output += `
            <div class="student-card">
                <p>Студент: ${students[i].name}</p>
                <p>Оценка: ${students[i].grade}</p>
            </div>
        `;
    }

    studentList.innerHTML = output;

    console.log("Список студентов успешно отображён.");
}


// =====================================
// 5. Расчёт среднего балла
// =====================================

function calculateAverage() {
    if (students.length === 0) {
        result.textContent = "Список студентов пуст.";
        return;
    }

    let sum = 0;

    for (let i = 0; i < students.length; i++) {
        console.log("Текущая оценка:", students[i].grade);

        sum += students[i].grade;

        console.log("Накопленная сумма:", sum);
    }

    // Делим на количество студентов
    let average = sum / students.length;

    console.log("Общая сумма:", sum);
    console.log("Количество студентов:", students.length);
    console.log("Средний балл:", average);

    result.textContent =
        `Средний балл: ${average.toFixed(1)}`;
}


// =====================================
// 6. Поиск лучшей оценки
// =====================================

function findBestGrade() {
    if (students.length === 0) {
        result.textContent = "Нет студентов для анализа.";
        return;
    }

    let max = students[0].grade;

    for (let i = 0; i < students.length; i++) {
        let currentGrade = students[i].grade;

        console.log("Проверяем оценку:", currentGrade);
        console.log("Текущее значение max:", max);

        // Ищем оценку больше текущего максимума
        if (currentGrade > max) {
            max = currentGrade;
        }
    }

    let bestStudents = students.filter(student => {
        return student.grade === max;
    });

    let names = bestStudents
        .map(student => student.name)
        .join(", ");

    result.textContent =
        `Лучшая оценка: ${max}\nСтудент: ${names}`;

    console.log("Максимальная оценка:", max);
}


// =====================================
// 7. Проверка и добавление студента
// =====================================

function addStudent() {
    let name = studentName.value.trim();
    let gradeText = studentGrade.value;

    // Проверяем пустое имя
    if (name === "") {
        console.warn("Имя студента не указано.");

        showMessage("Ошибка: введите имя студента.");
        return;
    }

    // Проверяем пустую оценку
    if (gradeText.trim() === "") {
        console.error("Оценка не указана.");

        showMessage("Ошибка: введите оценку.");
        return;
    }

    // Преобразуем строку в число
    let grade = Number(gradeText);

    console.log("Введённая оценка:", gradeText);
    console.log("Тип исходного значения:", typeof gradeText);
    console.log("Преобразованная оценка:", grade);
    console.log("Тип после преобразования:", typeof grade);

    // Проверяем правильность оценки
    if (
        !Number.isFinite(grade) ||
        grade < 0 ||
        grade > 100
    ) {
        console.error("Некорректная оценка:", grade);

        showMessage("Ошибка: оценка должна быть от 0 до 100.");
        return;
    }

    // Добавляем нового студента
    students.push({
        name: name,
        grade: grade
    });

    console.log("Студент добавлен:", name);

    console.table(students);

    showStudents();

    showMessage(`Студент ${name} успешно добавлен.`);

    // Очищаем поля
    studentName.value = "";
    studentGrade.value = "";
}


// =====================================
// 8. Поиск студента
// trim() и toLowerCase()
// =====================================

function searchStudent() {
    // debugger; // Используйте для практики отладки

    let query = searchInput.value.trim().toLowerCase();

    console.log("Поисковый запрос:", query);

    if (query === "") {
        showMessage("Введите имя для поиска.");
        return;
    }

    let found = students.find(student => {
        return student.name.toLowerCase() === query;
    });

    // Проверяем, найден ли студент
    if (found === undefined) {
        result.textContent = "Студент не найден.";

        console.warn("Поиск не дал результатов:", query);
        return;
    }

    result.textContent =
        `Найден студент: ${found.name}\nОценка: ${found.grade}`;

    console.log("Найден студент:", found);
}


// =====================================
// 9. Безопасное добавление студента
// try...catch и throw new Error()
// =====================================

function safeAddStudent() {
    try {
        let name = studentName.value.trim();
        let gradeText = studentGrade.value;

        if (name === "") {
            throw new Error("Имя студента не указано.");
        }

        if (gradeText.trim() === "") {
            throw new Error("Оценка не указана.");
        }

        let grade = Number(gradeText);

        if (
            !Number.isFinite(grade) ||
            grade < 0 ||
            grade > 100
        ) {
            throw new Error("Оценка должна быть от 0 до 100.");
        }

        students.push({
            name: name,
            grade: grade
        });

        console.log("Студент успешно добавлен:", name);

        console.table(students);

        showStudents();

        showMessage(`Студент ${name} успешно добавлен.`);

        studentName.value = "";
        studentGrade.value = "";

    } catch (error) {
        console.error("Ошибка добавления:", error.message);

        showMessage(`Ошибка: ${error.message}`);
    }
}


// =====================================
// 10. Обработчики событий
// =====================================

document.getElementById("showButton")
    .addEventListener("click", showStudents);

document.getElementById("averageButton")
    .addEventListener("click", calculateAverage);

document.getElementById("bestButton")
    .addEventListener("click", findBestGrade);

document.getElementById("addButton")
    .addEventListener("click", safeAddStudent);

document.getElementById("searchButton")
    .addEventListener("click", searchStudent);


// =====================================
// 11. Проверка программы
// =====================================

console.log("Программа электронного журнала запущена.");

console.table(students);

// Первоначально показываем студентов
showStudents();