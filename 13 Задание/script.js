// =====================================
// 1. Массив студентов
// =====================================

let students = [
    { id: 1, name: "Александр", grade: 85 },
    { id: 2, name: "Мария", grade: 92 },
    { id: 3, name: "Данияр", grade: 45 },
    { id: 4, name: "Алина", grade: 76 },
    { id: 5, name: "Тимур", grade: 35 }
];


// =====================================
// 2. Получение HTML-контейнеров
// =====================================

let allStudents = document.getElementById("allStudents");

let passedStudents = document.getElementById("passedStudents");

let failedStudents = document.getElementById("failedStudents");

let nameInput = document.getElementById("studentName");

let gradeInput = document.getElementById("studentGrade");

let message = document.getElementById("message");


// =====================================
// 3. Генерация уникального ID
// =====================================

function getNextId() {
    let maxId = 0;

    students.forEach(student => {
        if (student.id > maxId) {
            maxId = student.id;
        }
    });

    return maxId + 1;
}


// =====================================
// 4. Создание карточки студента
// =====================================

function createStudentCard(student) {

    // Создаём основную карточку

    let card = document.createElement("div");

    card.classList.add("student-card");

    card.dataset.id = student.id;

    // Создаём имя

    let name = document.createElement("h3");

    name.textContent = student.name;

    // Создаём оценку

    let grade = document.createElement("p");

    grade.textContent = "Оценка: " + student.grade;

    // Добавляем цвет по успеваемости

    if (student.grade >= 50) {
        card.classList.add("passed");
    } else {
        card.classList.add("failed");
    }

    // Контейнер кнопок

    let buttons = document.createElement("div");

    buttons.classList.add("card-buttons");

    // Создание кнопок

    let moveButton = createButton("Переместить", "move");

    let editButton = createButton("Редактировать", "edit");

    let copyButton = createButton("Копировать", "copy");

    let deleteButton = createButton("Удалить", "delete");

    let upButton = createButton("Выше", "up");

    let downButton = createButton("Ниже", "down");

    // Добавляем кнопки в карточку

    buttons.append(
        moveButton,
        editButton,
        copyButton,
        deleteButton,
        upButton,
        downButton
    );

    card.append(name, grade, buttons);

    return card;
}


// =====================================
// 5. Вспомогательная функция создания кнопок
// =====================================

function createButton(text, action) {

    let button = document.createElement("button");

    button.textContent = text;

    button.type = "button";

    button.dataset.action = action;

    // Назначаем CSS-класс

    if (action === "edit") {
        button.classList.add("edit-button");
    }

    if (action === "copy") {
        button.classList.add("copy-button");
    }

    if (action === "delete") {
        button.classList.add("delete-button");
    }

    if (action === "up" || action === "down") {
        button.classList.add("order-button");
    }

    if (action === "move") {
        button.classList.add("return-button");
    }

    return button;
}


// =====================================
// 6. Отображение всех студентов
// =====================================

function renderStudents() {

    // Очищаем основной контейнер

    allStudents.replaceChildren();

    // Создаём карточки из массива

    students.forEach(student => {

        let card = createStudentCard(student);

        allStudents.append(card);
    });

    updateEmptyMessages();
}


// =====================================
// 7. Проверка пустых разделов
// =====================================

function updateEmptyMessages() {

    let containers = [
        allStudents,
        passedStudents,
        failedStudents
    ];

    containers.forEach(container => {

        // Удаляем старое сообщение

        let oldMessage = container.querySelector(".empty-message");

        if (oldMessage) {
            oldMessage.remove();
        }

        // Проверяем наличие карточек

        let cards = container.querySelectorAll(".student-card");

        if (cards.length === 0) {

            let empty = document.createElement("p");

            empty.classList.add("empty-message");

            empty.textContent = "Список пуст";

            container.append(empty);
        }
    });
}


// =====================================
// 8. Уведомления
// =====================================

function showMessage(text) {

    let notification = document.createElement("div");

    notification.classList.add("notification");

    notification.textContent = text;

    // Добавляем новое уведомление в начало блока

    message.prepend(notification);
}


// =====================================
// 9. Добавление студента
// =====================================

function addNewStudent(position) {

    let name = nameInput.value.trim();

    let gradeValue = gradeInput.value;

    let grade = Number(gradeValue);

    // Проверяем имя

    if (name === "") {
        showMessage("Введите имя студента!");
        return;
    }

    // Проверяем оценку

    if (gradeValue.trim() === "" ||
        !Number.isFinite(grade) ||
        grade < 0 ||
        grade > 100) {

        showMessage("Оценка должна быть от 0 до 100!");
        return;
    }

    // Создаём объект студента

    let student = {
        id: getNextId(),
        name: name,
        grade: grade
    };

    // Обновляем массив

    if (position === "start") {
        students.unshift(student);
    } else {
        students.push(student);
    }

    // Создаём карточку

    let card = createStudentCard(student);

    // Добавляем в начало или конец

    if (position === "start") {
        allStudents.prepend(card);
    } else {
        allStudents.append(card);
    }

    // Очищаем поля

    nameInput.value = "";

    gradeInput.value = "";

    updateEmptyMessages();

    showMessage("Студент добавлен");
}


// =====================================
// 10. Перемещение карточки
// =====================================

function moveStudent(card) {

    let id = Number(card.dataset.id);

    let student = students.find(item => item.id === id);

    if (!student) {
        return;
    }

    // Если карточка в общем списке

    if (card.parentElement === allStudents) {

        if (student.grade >= 50) {
            passedStudents.append(card);
        } else {
            failedStudents.append(card);
        }

    } else {

        // Если карточка в другом разделе,
        // возвращаем её в общий список

        allStudents.append(card);
    }

    updateEmptyMessages();

    showMessage("Карточка перемещена");
}


// =====================================
// 11. Редактирование карточки
// =====================================

function editStudent(card) {

    let id = Number(card.dataset.id);

    let student = students.find(item => item.id === id);

    if (!student) {
        return;
    }

    // Запоминаем исходное расположение

    let originalContainer = card.parentElement;

    // Создаём форму

    let form = document.createElement("div");

    form.classList.add("edit-form");

    // Поле имени

    let editName = document.createElement("input");

    editName.type = "text";

    editName.value = student.name;

    // Поле оценки

    let editGrade = document.createElement("input");

    editGrade.type = "number";

    editGrade.value = student.grade;

    // Кнопка сохранения

    let saveButton = document.createElement("button");

    saveButton.textContent = "Сохранить";

    saveButton.type = "button";

    // Кнопка отмены

    let cancelButton = document.createElement("button");

    cancelButton.textContent = "Отмена";

    cancelButton.type = "button";

    // Добавляем форму

    form.append(
        editName,
        editGrade,
        saveButton,
        cancelButton
    );

    // Заменяем карточку формой

    card.replaceWith(form);

    // Сохранение изменений

    saveButton.addEventListener("click", function() {

        let newName = editName.value.trim();

        let gradeValue = editGrade.value;

        let newGrade = Number(gradeValue);

        // Проверяем имя

        if (newName === "") {
            showMessage("Имя не может быть пустым!");
            return;
        }

        // Проверяем оценку

        if (
            gradeValue.trim() === "" ||
            !Number.isFinite(newGrade) ||
            newGrade < 0 ||
            newGrade > 100
        ) {
            showMessage("Введите оценку от 0 до 100!");
            return;
        }

        // Обновляем объект в массиве

        student.name = newName;

        student.grade = newGrade;

        // Создаём обновлённую карточку

        let newCard = createStudentCard(student);

        // Заменяем форму новой карточкой

        form.replaceWith(newCard);

        // Если редактировали карточку в разделе успеваемости,
        // проверяем, соответствует ли новый балл разделу

        if (originalContainer !== allStudents) {

            if (newGrade >= 50) {
                passedStudents.append(newCard);
            } else {
                failedStudents.append(newCard);
            }
        }

        updateEmptyMessages();

        showMessage("Данные обновлены");
    });

    // Отмена редактирования

    cancelButton.addEventListener("click", function() {

        // Возвращаем исходную карточку

        form.replaceWith(card);

        updateEmptyMessages();
    });
}


// =====================================
// 12. Копирование карточки
// =====================================

function copyStudent(card) {

    let id = Number(card.dataset.id);

    let student = students.find(item => item.id === id);

    if (!student) {
        return;
    }

    // Создаём копию DOM-элемента

    let copy = card.cloneNode(true);

    // Создаём новый объект студента

    let newStudent = {
        id: getNextId(),
        name: student.name + " Копия",
        grade: student.grade
    };

    // Обновляем данные копии

    copy.dataset.id = newStudent.id;

    copy.querySelector("h3").textContent = newStudent.name;

    // Добавляем новый объект в массив

    students.push(newStudent);

    // Добавляем копию в тот же контейнер

    card.parentElement.append(copy);

    updateEmptyMessages();

    showMessage("Карточка скопирована");
}


// =====================================
// 13. Удаление карточки
// =====================================

function deleteStudent(card) {

    let id = Number(card.dataset.id);

    let student = students.find(item => item.id === id);

    if (!student) {
        return;
    }

    let confirmed = confirm(
        "Удалить студента " + student.name + "?"
    );

    if (!confirmed) {
        return;
    }

    // Удаляем объект из массива

    students = students.filter(item => item.id !== id);

    // Удаляем карточку из DOM

    card.remove();

    updateEmptyMessages();

    showMessage("Студент удалён");
}


// =====================================
// 14. Перемещение карточки выше
// =====================================

function moveUp(card) {

    let previous = card.previousElementSibling;

    // Пропускаем другие элементы, если они есть

    while (previous && !previous.classList.contains("student-card")) {
        previous = previous.previousElementSibling;
    }

    if (previous) {
        previous.before(card);
    }
}


// =====================================
// 15. Перемещение карточки ниже
// =====================================

function moveDown(card) {

    let next = card.nextElementSibling;

    // Пропускаем другие элементы, если они есть

    while (next && !next.classList.contains("student-card")) {
        next = next.nextElementSibling;
    }

    if (next) {
        next.after(card);
    }
}


// =====================================
// 16. Очистка списка пересдачи
// =====================================

function clearFailedStudents() {

    let cards = failedStudents.querySelectorAll(".student-card");

    if (cards.length === 0) {
        showMessage("Список пересдачи уже пуст");
        return;
    }

    let confirmed = confirm(
        "Удалить всех студентов из списка пересдачи?"
    );

    if (!confirmed) {
        return;
    }

    // Собираем ID студентов для удаления

    let idsToDelete = Array.from(cards).map(card => {
        return Number(card.dataset.id);
    });

    // Удаляем соответствующие объекты из массива

    students = students.filter(student => {
        return !idsToDelete.includes(student.id);
    });

    // Очищаем контейнер

    failedStudents.replaceChildren();

    updateEmptyMessages();

    showMessage("Список пересдачи очищен");
}


// =====================================
// 17. Возврат всех студентов
// =====================================

function returnAllStudents() {

    // Получаем существующие карточки

    let passedCards = passedStudents.querySelectorAll(".student-card");

    let failedCards = failedStudents.querySelectorAll(".student-card");

    // Перемещаем карточки, не создавая новые

    passedCards.forEach(card => {
        allStudents.append(card);
    });

    failedCards.forEach(card => {
        allStudents.append(card);
    });

    updateEmptyMessages();

    showMessage("Все карточки возвращены в общий список");
}


// =====================================
// 18. Обработка кнопок через делегирование
// =====================================

// Обработчик назначен один раз на документ.
// Поэтому он работает и для карточек-копий.

document.addEventListener("click", function(event) {

    let button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    let card = button.closest(".student-card");

    if (!card) {
        return;
    }

    let action = button.dataset.action;

    if (action === "move") {
        moveStudent(card);
    }

    if (action === "edit") {
        editStudent(card);
    }

    if (action === "copy") {
        copyStudent(card);
    }

    if (action === "delete") {
        deleteStudent(card);
    }

    if (action === "up") {
        moveUp(card);
    }

    if (action === "down") {
        moveDown(card);
    }
});


// =====================================
// 19. Подключение кнопок управления
// =====================================

// Добавить в конец

document.getElementById("addStudent").addEventListener("click", function() {

    addNewStudent("end");
});


// Добавить в начало

document.getElementById("addStudentStart").addEventListener("click", function() {

    addNewStudent("start");
});


// Очистить список пересдачи

document.getElementById("clearFailed").addEventListener("click", function() {

    clearFailedStudents();
});


// Вернуть всех в общий список

document.getElementById("returnAll").addEventListener("click", function() {

    returnAllStudents();
});


// =====================================
// 20. Запуск программы
// =====================================

renderStudents();

showMessage("Электронный журнал загружен");