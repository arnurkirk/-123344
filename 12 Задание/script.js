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
// 2. Поиск HTML-элементов
// =====================================

let title = document.getElementById("pageTitle");

let nameInput = document.querySelector("#studentName");

let gradeInput = document.getElementById("studentGrade");

let buttons = document.querySelectorAll("button");

console.log("Заголовок:", title);
console.log("Поле имени:", nameInput);
console.log("Все кнопки:", buttons);

console.log("Количество кнопок:", buttons.length);
console.log("Первая кнопка:", buttons[0]);


// Получение дочерних элементов controls

let controls = document.getElementById("controls");

console.log("Родительский элемент кнопок:", controls);
console.log("Дочерние элементы controls:", controls.children);


// =====================================
// 3. Изменение содержимого страницы
// =====================================

// Изменяем заголовок через textContent

title.textContent = "Журнал успеваемости студентов";


// Приветственное сообщение

function showWelcomeMessage() {
    let message = document.getElementById("message");

    message.textContent = "Добро пожаловать в электронный журнал!";
}


// =====================================
// 4. Статистика студентов
// =====================================

function updateStatistics() {
    let statistics = document.getElementById("statistics");

    let total = students.length;

    let passed = students.filter(student => student.grade >= 50).length;

    let failed = students.filter(student => student.grade < 50).length;

    let average = 0;

    if (total > 0) {
        let sum = students.reduce((result, student) => {
            return result + student.grade;
        }, 0);

        average = (sum / total).toFixed(1);
    }

    // innerHTML используется для статической HTML-разметки

    statistics.innerHTML = `
        <strong>Всего студентов: ${total}</strong>
        <p>Успеваемость: ${passed}</p>
        <p>Не сдали: ${failed}</p>
        <p>Средняя оценка: ${average}</p>
    `;
}


// =====================================
// 5. Создание карточек студентов
// =====================================

function renderStudents() {
    let studentList = document.getElementById("studentList");

    // Очищаем старые карточки

    studentList.innerHTML = "";

    // Перебираем массив студентов

    students.forEach((student, index) => {

        // Создаём карточку

        let card = document.createElement("div");

        card.classList.add("student-card");

        // Добавляем CSS-класс по успеваемости

        card.classList.remove("excellent", "passed", "failed");

        if (student.grade >= 90) {
            card.classList.add("excellent");
        } else if (student.grade >= 50) {
            card.classList.add("passed");
        } else {
            card.classList.add("failed");
        }

        // Добавляем атрибуты карточки

        card.setAttribute("title", "Оценка: " + student.grade);

        card.setAttribute("data-index", index);

        console.log("Индекс карточки:", card.getAttribute("data-index"));

        console.log("Индекс через dataset:", card.dataset.index);

        // Используем style для изучения DOM

        card.style.padding = "16px";

        // Создаём элемент имени

        let name = document.createElement("p");

        name.textContent = "Имя студента: " + student.name;

        // Создаём элемент оценки

        let grade = document.createElement("p");

        grade.textContent = "Оценка: " + student.grade;

        // Создаём кнопку удаления

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Удалить";

        deleteButton.classList.add("delete-button");

        deleteButton.setAttribute("type", "button");

        // Обработчик удаления

        deleteButton.addEventListener("click", function() {

            let confirmed = confirm(
                "Вы действительно хотите удалить студента " + student.name + "?"
            );

            if (confirmed) {

                // Удаляем студента из массива

                students.splice(index, 1);

                // Обновляем страницу

                renderStudents();

                updateStatistics();

                document.getElementById("message").textContent =
                    "Студент удалён!";
            }
        });

        // Добавляем элементы в карточку

        card.append(name, grade, deleteButton);

        // Добавляем карточку на страницу

        studentList.append(card);
    });

    // Обновляем статистику

    updateStatistics();
}


// =====================================
// 6. Добавление студента
// =====================================

function addStudent() {

    // Получаем значения полей

    let name = nameInput.value.trim();

    let gradeValue = gradeInput.value;

    let grade = Number(gradeValue);

    let message = document.getElementById("message");

    console.log("Имя:", name);

    console.log("Оценка:", grade);

    // Проверка имени

    if (name === "") {
        message.textContent = "Ошибка: введите имя студента!";
        return;
    }

    // Проверка пустой оценки

    if (gradeValue.trim() === "") {
        message.textContent = "Ошибка: введите оценку!";
        return;
    }

    // Проверка оценки

    if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
        message.textContent = "Ошибка: оценка должна быть от 0 до 100!";
        return;
    }

    // Добавляем студента в массив

    students.push({
        name: name,
        grade: grade
    });

    // Обновляем карточки и статистику

    renderStudents();

    // Очищаем поля

    nameInput.value = "";

    gradeInput.value = "";

    message.textContent = "Студент успешно добавлен!";
}


// =====================================
// 7. Поиск студентов
// =====================================

let searchInput = document.getElementById("searchInput");

function searchStudents() {

    let searchValue = searchInput.value.trim().toLowerCase();

    let cards = document.querySelectorAll(".student-card");

    let foundCount = 0;

    cards.forEach(card => {

        let index = Number(card.getAttribute("data-index"));

        let student = students[index];

        if (student && student.name.toLowerCase().includes(searchValue)) {

            card.style.display = "";

            foundCount++;

        } else {

            card.style.display = "none";
        }
    });

    // Показываем сообщение, если совпадений нет

    let message = document.getElementById("message");

    if (foundCount === 0) {
        message.textContent = "Студенты не найдены!";
    } else {
        message.textContent = "";
    }
}


// =====================================
// 8. Переключение темы
// =====================================

function changeTheme() {

    document.body.classList.toggle("dark-theme");
}


// =====================================
// 9. Работа с родительскими и дочерними элементами
// =====================================

function inspectDOM() {

    let card = document.querySelector(".student-card");

    if (card) {

        // Получаем родителя карточки

        console.log("Родитель карточки:", card.parentElement);

        // Получаем дочерние элементы

        console.log("Дочерние элементы:", card.children);

        console.log("Количество дочерних элементов:", card.children.length);

        // Получаем первый дочерний элемент

        let firstChild = card.children[0];

        console.log("Первый дочерний элемент:", firstChild);

        // Изменяем его текст

        firstChild.textContent = "Имя студента: " + students[0].name;
    }
}


// =====================================
// 10. Обработчики событий
// =====================================

// Кнопка добавления

document.getElementById("addButton").addEventListener("click", addStudent);


// Кнопка переключения темы

document.getElementById("themeButton").addEventListener("click", changeTheme);


// Поле поиска

searchInput.addEventListener("input", searchStudents);


// =====================================
// 11. Запуск программы
// =====================================

showWelcomeMessage();

renderStudents();

inspectDOM();