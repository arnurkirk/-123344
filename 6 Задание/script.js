
// =====================================
// 1. Исходные данные
// =====================================

let students = [
    { id: 1, name: "Александр", grade: 85 },
    { id: 2, name: "Мария", grade: 92 },
    { id: 3, name: "Данияр", grade: 45 },
    { id: 4, name: "Алина", grade: 76 },
    { id: 5, name: "Руслан", grade: 60 },
    { id: 6, name: "София", grade: 98 },
    { id: 7, name: "Тимур", grade: 35 },
    { id: 8, name: "Диана", grade: 81 }
];

let nextId = 9;


// =====================================
// 2. Функция уведомлений
// =====================================

function showNotification(message, type = "success") {
    let notification = document.getElementById("notification");

    notification.textContent = message;
    notification.className = type;
}


// =====================================
// 3. Функция отображения студентов
// =====================================

function renderStudents() {
    let table = document.getElementById("studentTable");

    let searchText = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    let filter = document.getElementById("filterSelect").value;

    // Сначала выполняем поиск
    let filteredStudents = students.filter(function(student) {
        return student.name.toLowerCase().includes(searchText);
    });

    // Затем выполняем фильтрацию по оценкам
    filteredStudents = filteredStudents.filter(function(student) {
        switch (filter) {
            case "excellent":
                return student.grade >= 90 && student.grade <= 100;

            case "good":
                return student.grade >= 75 && student.grade < 90;

            case "satisfactory":
                return student.grade >= 50 && student.grade < 75;

            case "failed":
                return student.grade < 50;

            default:
                return true;
        }
    });

    // Очищаем таблицу перед выводом
    table.innerHTML = "";

    if (filteredStudents.length === 0) {
        table.innerHTML =
            '<tr><td colspan="4">Студенты не найдены</td></tr>';

        return;
    }

    // Выводим подходящих студентов
    for (let i = 0; i < filteredStudents.length; i++) {
        let student = filteredStudents[i];

        let row = document.createElement("tr");

        // Защита имени от вставки HTML-кода
        let safeName = student.name.replace(/[&<>"']/g, function(char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });

        row.innerHTML = `
            <td>${i + 1}</td>
            <td>${safeName}</td>
            <td>${student.grade}</td>
            <td>
                <button class="editButton" data-action="edit"
                    data-id="${student.id}">
                    Изменить
                </button>

                <button class="deleteButton" data-action="delete"
                    data-id="${student.id}">
                    Удалить
                </button>
            </td>
        `;

        table.appendChild(row);
    }
}


// =====================================
// 4. Функция обновления статистики
// =====================================

function updateStatistics() {
    let statistics = document.getElementById("statistics");

    let sum = 0;
    let excellent = 0;
    let passed = 0;
    let failed = 0;

    for (let i = 0; i < students.length; i++) {
        sum += students[i].grade;

        if (students[i].grade >= 90) {
            excellent++;
        }

        if (students[i].grade >= 50) {
            passed++;
        } else {
            failed++;
        }
    }

    let average = students.length > 0
        ? (sum / students.length).toFixed(1)
        : 0;

    statistics.innerHTML = `
        Всего студентов: ${students.length}<br>
        Средний балл: ${average}<br>
        Отличников: ${excellent}<br>
        Сдали: ${passed}<br>
        Не сдали: ${failed}
    `;
}


// =====================================
// 5. Добавление студента — событие submit
// =====================================

let form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let nameInput = document.getElementById("studentName");
    let gradeInput = document.getElementById("studentGrade");

    let name = nameInput.value.trim();
    let gradeText = gradeInput.value.trim();
    let grade = Number(gradeText);

    // Проверка введённых данных
    if (name === "") {
        showNotification("Введите имя студента", "error");
        return;
    }

    if (
        gradeText === "" ||
        !Number.isFinite(grade) ||
        grade < 0 ||
        grade > 100
    ) {
        showNotification("Введите оценку от 0 до 100", "error");
        return;
    }

    // Добавление нового студента
    students.push({
        id: nextId++,
        name: name,
        grade: grade
    });

    // Очистка формы
    form.reset();

    // Обновление страницы
    renderStudents();
    updateStatistics();

    showNotification("Студент успешно добавлен");
});


// =====================================
// 6. Поиск студента — событие input
// =====================================

let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {
    renderStudents();
});


// =====================================
// 7. Фильтрация — событие change
// =====================================

let filterSelect = document.getElementById("filterSelect");

filterSelect.addEventListener("change", function() {
    renderStudents();

    showNotification("Фильтр успешно применён");
});


// =====================================
// 8. Сортировка — событие click
// =====================================

function sortStudents() {
    students.sort(function(a, b) {
        return b.grade - a.grade;
    });

    renderStudents();
    updateStatistics();

    showNotification("Список студентов отсортирован");
}

document.getElementById("sortButton")
    .addEventListener("click", sortStudents);


// =====================================
// 9. Изменение и удаление — объект event
// =====================================

document.getElementById("studentTable")
    .addEventListener("click", function(event) {

        // Определяем нажатую кнопку
        let button = event.target.closest("button");

        if (!button || !this.contains(button)) {
            return;
        }

        let studentId = Number(button.dataset.id);

        let index = students.findIndex(function(student) {
            return student.id === studentId;
        });

        if (index === -1) {
            return;
        }

        // Изменение оценки
        if (button.dataset.action === "edit") {
            let newGrade = prompt(
                "Введите новую оценку для " + students[index].name
            );

            if (newGrade === null) {
                return;
            }

            if (newGrade.trim() === "") {
                showNotification("Оценка не может быть пустой", "error");
                return;
            }

            let grade = Number(newGrade);

            if (
                !Number.isFinite(grade) ||
                grade < 0 ||
                grade > 100
            ) {
                showNotification("Некорректная оценка", "error");
                return;
            }

            students[index].grade = grade;

            renderStudents();
            updateStatistics();

            showNotification("Оценка успешно изменена");
        }

        // Удаление студента
        if (button.dataset.action === "delete") {
            let confirmation = confirm(
                "Удалить студента " + students[index].name + "?"
            );

            if (confirmation) {
                students.splice(index, 1);

                renderStudents();
                updateStatistics();

                showNotification("Студент успешно удалён");
            }
        }
    });


// =====================================
// 10. Управление клавиатурой — keydown
// =====================================

// Очистка поиска клавишей Escape
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        this.value = "";
        renderStudents();
    }
});

// Быстрый переход к поиску через Ctrl + K
document.addEventListener("keydown", function(event) {
    if (event.ctrlKey && event.key.toLowerCase() === "k") {
        event.preventDefault();

        searchInput.focus();
    }
});


// =====================================
// 11. События focus и blur
// =====================================

let nameInput = document.getElementById("studentName");
let gradeInput = document.getElementById("studentGrade");

// Подсветка поля имени
nameInput.addEventListener("focus", function() {
    this.classList.add("activeField");
});

nameInput.addEventListener("blur", function() {
    this.classList.remove("activeField");
});

// Подсветка поля оценки
gradeInput.addEventListener("focus", function() {
    this.classList.add("activeField");
});

gradeInput.addEventListener("blur", function() {
    this.classList.remove("activeField");

    if (this.value.trim() === "") {
        return;
    }

    let grade = Number(this.value);

    if (
        !Number.isFinite(grade) ||
        grade < 0 ||
        grade > 100
    ) {
        showNotification("Оценка должна быть от 0 до 100", "error");
    }
});


// =====================================
// 12. Запуск электронного журнала
// =====================================

renderStudents();
updateStatistics();
