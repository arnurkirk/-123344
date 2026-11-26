
// =====================================
// 1. Исходные массивы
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

// Проверка исходных массивов
console.log("Студенты:", students);
console.log("Оценки:", grades);

// Количество студентов
console.log("Количество студентов:", students.length);

// Первый студент
console.log("Первый студент:", students[0], grades[0]);

// Последний студент
console.log(
    "Последний студент:",
    students[students.length - 1],
    grades[grades.length - 1]
);

// Изменение оценки третьего студента
grades[2] = 55;

console.log("Обновлённые оценки:", grades);


// =====================================
// 2. Переменные для отображения
// =====================================

// Здесь хранятся индексы студентов в порядке отображения.
// null означает обычный порядок массивов.

let displayOrder = null;


// =====================================
// 3. Функция уведомлений
// =====================================

function showNotification(message) {
    document.getElementById("notification").textContent = message;
}


// =====================================
// 4. Функция отображения студентов — forEach()
// =====================================

function showStudents() {
    let table = document.getElementById("studentTable");
    let result = "";

    // Получаем порядок отображения
    let indexes = displayOrder === null
        ? students.map((name, index) => index)
        : displayOrder;

    // Получаем выбранную категорию
    let filter = document.getElementById("filterSelect").value;

    // Создаём массив записей с именами и оценками
    let records = indexes.map(function(index) {
        return {
            index: index,
            name: students[index],
            grade: grades[index]
        };
    });

    // Фильтрация массива
    records = records.filter(function(student) {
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

    // Перебор студентов через forEach
    records.forEach(function(student, position) {
        let status = student.grade >= 50 ? "Сдал" : "Не сдал";

        result += `
            <tr>
                <td>${position + 1}</td>
                <td>${student.name}</td>
                <td>${student.grade}</td>
                <td>${status}</td>
            </tr>
        `;
    });

    if (records.length === 0) {
        result = `
            <tr>
                <td colspan="4">Список студентов пуст</td>
            </tr>
        `;
    }

    table.innerHTML = result;
}


// =====================================
// 5. Функция обновления статистики
// =====================================

function updateStatistics() {
    let statistics = document.getElementById("statistics");

    let sum = 0;
    let passed = 0;
    let failed = 0;

    grades.forEach(function(grade) {
        sum += grade;

        if (grade >= 50) {
            passed++;
        } else {
            failed++;
        }
    });

    let average = grades.length > 0
        ? (sum / grades.length).toFixed(1)
        : 0;

    statistics.innerHTML = `
        Количество студентов: ${students.length}<br>
        Средний балл: ${average}<br>
        Сдали: ${passed}<br>
        Не сдали: ${failed}
    `;
}


// =====================================
// 6. Функция обновления всей страницы
// =====================================

function updatePage() {
    showStudents();
    updateStatistics();
}


// =====================================
// 7. Добавление в конец — push()
// =====================================

document.getElementById("addEndButton")
    .addEventListener("click", function() {

        let name = document.getElementById("studentName").value.trim();
        let gradeText = document.getElementById("studentGrade").value.trim();
        let grade = Number(gradeText);

        if (name === "") {
            showNotification("Введите имя студента");
            return;
        }

        if (
            gradeText === "" ||
            !Number.isFinite(grade) ||
            grade < 0 ||
            grade > 100
        ) {
            showNotification("Введите оценку от 0 до 100");
            return;
        }

        students.push(name);
        grades.push(grade);

        displayOrder = null;

        document.getElementById("studentName").value = "";
        document.getElementById("studentGrade").value = "";

        updatePage();
        showNotification("Студент добавлен в конец списка");
});


// =====================================
// 8. Добавление в начало — unshift()
// =====================================

document.getElementById("addStartButton")
    .addEventListener("click", function() {

        let name = document.getElementById("studentName").value.trim();
        let gradeText = document.getElementById("studentGrade").value.trim();
        let grade = Number(gradeText);

        if (name === "") {
            showNotification("Введите имя студента");
            return;
        }

        if (
            gradeText === "" ||
            !Number.isFinite(grade) ||
            grade < 0 ||
            grade > 100
        ) {
            showNotification("Введите оценку от 0 до 100");
            return;
        }

        students.unshift(name);
        grades.unshift(grade);

        displayOrder = null;

        document.getElementById("studentName").value = "";
        document.getElementById("studentGrade").value = "";

        updatePage();
        showNotification("Студент добавлен в начало списка");
});


// =====================================
// 9. Удаление последнего — pop()
// =====================================

document.getElementById("removeLastButton")
    .addEventListener("click", function() {

        if (students.length === 0) {
            showNotification("Список студентов пуст");
            return;
        }

        if (confirm("Удалить последнего студента?")) {
            students.pop();
            grades.pop();

            displayOrder = null;

            updatePage();
            showNotification("Последний студент удалён");
        }
});


// =====================================
// 10. Удаление первого — shift()
// =====================================

document.getElementById("removeFirstButton")
    .addEventListener("click", function() {

        if (students.length === 0) {
            showNotification("Список студентов пуст");
            return;
        }

        if (confirm("Удалить первого студента?")) {
            students.shift();
            grades.shift();

            displayOrder = null;

            updatePage();
            showNotification("Первый студент удалён");
        }
});


// =====================================
// 11. Удаление выбранного — splice()
// =====================================

document.getElementById("deleteSelectedButton")
    .addEventListener("click", function() {

        let number = Number(
            document.getElementById("studentNumber").value
        );

        if (
            !Number.isInteger(number) ||
            number < 1 ||
            number > students.length
        ) {
            showNotification("Укажите правильный номер студента");
            return;
        }

        let index = number - 1;

        if (confirm("Удалить студента " + students[index] + "?")) {
            students.splice(index, 1);
            grades.splice(index, 1);

            displayOrder = null;

            updatePage();
            showNotification("Выбранный студент удалён");
        }
});


// =====================================
// 12. Замена данных — splice()
// =====================================

document.getElementById("replaceButton")
    .addEventListener("click", function() {

        let number = Number(
            document.getElementById("studentNumber").value
        );

        let newName = document.getElementById("newName").value.trim();
        let gradeText = document.getElementById("newGrade").value.trim();
        let newGrade = Number(gradeText);

        if (
            !Number.isInteger(number) ||
            number < 1 ||
            number > students.length
        ) {
            showNotification("Укажите правильный номер студента");
            return;
        }

        if (newName === "") {
            showNotification("Введите новое имя");
            return;
        }

        if (
            gradeText === "" ||
            !Number.isFinite(newGrade) ||
            newGrade < 0 ||
            newGrade > 100
        ) {
            showNotification("Введите оценку от 0 до 100");
            return;
        }

        let index = number - 1;

        students.splice(index, 1, newName);
        grades.splice(index, 1, newGrade);

        displayOrder = null;

        document.getElementById("newName").value = "";
        document.getElementById("newGrade").value = "";

        updatePage();
        showNotification("Данные студента успешно заменены");
});


// =====================================
// 13. Поиск — includes() и indexOf()
// =====================================

document.getElementById("searchButton")
    .addEventListener("click", function() {

        let searchName = document.getElementById("searchInput")
            .value.trim().toLowerCase();

        let result = document.getElementById("searchResult");

        if (searchName === "") {
            result.textContent = "Введите имя для поиска";
            return;
        }

        // Создаём массив имён в нижнем регистре
        let lowerNames = students.map(function(name) {
            return name.toLowerCase();
        });

        // Проверяем наличие имени
        if (lowerNames.includes(searchName)) {

            // Находим индекс студента
            let index = lowerNames.indexOf(searchName);

            result.innerHTML = `
                Имя: ${students[index]}<br>
                Номер: ${index + 1}<br>
                Оценка: ${grades[index]}
            `;

        } else {
            result.textContent = "Студент не найден";
        }
});


// =====================================
// 14. Первые три студента — slice()
// =====================================

document.getElementById("firstThreeButton")
    .addEventListener("click", function() {

        let firstNames = students.slice(0, 3);
        let firstGrades = grades.slice(0, 3);

        let result = "";

        firstNames.forEach(function(name, index) {
            result += name + " — " + firstGrades[index] + " баллов<br>";
        });

        document.getElementById("sliceResult").innerHTML =
            "<b>Первые три студента:</b><br>" + result;

        // Исходные массивы не изменяются
        console.log("Первые имена:", firstNames);
        console.log("Первые оценки:", firstGrades);
});


// =====================================
// 15. Последние три студента — slice()
// =====================================

document.getElementById("lastThreeButton")
    .addEventListener("click", function() {

        let lastNames = students.slice(-3);
        let lastGrades = grades.slice(-3);

        let result = "";

        lastNames.forEach(function(name, index) {
            result += name + " — " + lastGrades[index] + " баллов<br>";
        });

        document.getElementById("sliceResult").innerHTML =
            "<b>Последние три студента:</b><br>" + result;

        console.log("Последние имена:", lastNames);
        console.log("Последние оценки:", lastGrades);
});


// =====================================
// 16. Сортировка по алфавиту — sort()
// =====================================

document.getElementById("sortButton")
    .addEventListener("click", function() {

        // Создаём массив индексов
        displayOrder = students.map(function(name, index) {
            return index;
        });

        // Сортируем индексы по именам
        displayOrder.sort(function(a, b) {
            return students[a].localeCompare(students[b], "ru");
        });

        showStudents();

        showNotification("Студенты отсортированы по алфавиту");
});


// =====================================
// 17. Обратный порядок — reverse()
// =====================================

document.getElementById("reverseButton")
    .addEventListener("click", function() {

        if (displayOrder === null) {
            displayOrder = students.map(function(name, index) {
                return index;
            });
        }

        // Изменяем порядок отображения индексов
        displayOrder.reverse();

        showStudents();

        showNotification("Порядок студентов изменён на обратный");
});


// =====================================
// 18. Возврат полного списка
// =====================================

document.getElementById("showAllButton")
    .addEventListener("click", function() {

        displayOrder = null;

        document.getElementById("filterSelect").value = "all";

        updatePage();

        showNotification("Показан полный список студентов");
});


// =====================================
// 19. Фильтрация — filter()
// =====================================

document.getElementById("filterSelect")
    .addEventListener("change", function() {

        showStudents();

        showNotification("Фильтр применён");
});


// =====================================
// 20. Формирование сообщений — map()
// =====================================

function createMessages() {
    let messages = students.map(function(name, index) {

        let grade = grades[index];

        let status = grade >= 50 ? "Сдал" : "Не сдал";

        return name + " — " + grade + " баллов — " + status;
    });

    return messages;
}


// =====================================
// 21. Вывод сообщений на страницу
// =====================================

function showMessages() {
    let messages = createMessages();

    let result = "";

    messages.forEach(function(message) {
        result += "<p>" + message + "</p>";
    });

    document.getElementById("messages").innerHTML =
        result || "Нет данных о студентах";
}


// =====================================
// 22. Запуск электронного журнала
// =====================================

function updatePage() {
    showStudents();
    updateStatistics();
    showMessages();
}

updatePage();
