// =====================================
// 1. Основные переменные
// =====================================

const API_URL = "https://jsonplaceholder.typicode.com/users";

let students = [];
let currentEditId = null;
let lastRequest = null;

const studentList = document.getElementById("studentList");
const loadButton = document.getElementById("loadButton");
const retryButton = document.getElementById("retryButton");

const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");

const studentForm = document.getElementById("studentForm");
const message = document.getElementById("message");

const requestState = document.getElementById("requestState");
const httpStatus = document.getElementById("httpStatus");
const requestTime = document.getElementById("requestTime");
const stateHistory = document.getElementById("stateHistory");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const detailsPanel = document.getElementById("detailsPanel");
const studentDetails = document.getElementById("studentDetails");
const closeDetailsButton = document.getElementById("closeDetailsButton");

const editPanel = document.getElementById("editPanel");
const editForm = document.getElementById("editForm");
const editName = document.getElementById("editName");
const editEmail = document.getElementById("editEmail");
const cancelEditButton = document.getElementById("cancelEditButton");


// =====================================
// 2. Названия состояний readyState
// =====================================

const readyStateNames = {
    0: "UNSENT",
    1: "OPENED",
    2: "HEADERS_RECEIVED",
    3: "LOADING",
    4: "DONE"
};


// =====================================
// 3. Вывод сообщений
// =====================================

function showMessage(text, type = "success") {
    message.textContent = text;
    message.className = type;
}


// =====================================
// 4. Общая функция HTTP-запросов
// =====================================

function sendRequest(method, url, data = null, onSuccess = null) {

    const xhr = new XMLHttpRequest();

    // Запоминаем время начала
    const startTime = performance.now();

    // Сохраняем последний запрос для повторения
    lastRequest = {
        method: method,
        url: url,
        data: data
    };

    // Очищаем историю состояний
    stateHistory.replaceChildren();

    // Показываем индикатор загрузки
    progressBar.hidden = false;
    progressBar.removeAttribute("value");
    progressText.textContent = "Получение данных...";

    // =====================================
    // 4.1. Подготовка запроса
    // =====================================

    xhr.open(method, url);

    // Ограничение времени ожидания
    xhr.timeout = 10000;

    // Заголовок для отправки JSON
    if (data !== null) {
        xhr.setRequestHeader(
            "Content-Type",
            "application/json"
        );
    }

    // =====================================
    // 4.2. Отслеживание readyState
    // =====================================

    xhr.onreadystatechange = function() {

        const state = xhr.readyState;
        const stateName = readyStateNames[state];

        requestState.textContent =
            state + " — " + stateName;

        console.log(
            "Состояние запроса:",
            state,
            stateName
        );

        // Добавляем состояние в историю
        const item = document.createElement("li");

        item.textContent = state + " — " + stateName;

        stateHistory.append(item);
    };

    // =====================================
    // 4.3. Отслеживание прогресса
    // =====================================

    xhr.onprogress = function(event) {

        if (event.lengthComputable) {

            const percent =
                (event.loaded / event.total) * 100;

            progressBar.value = percent;

            progressText.textContent =
                "Загрузка: " + percent.toFixed(0) + "%";

        } else {

            // Размер ответа неизвестен
            progressBar.removeAttribute("value");

            progressText.textContent =
                "Получение данных...";
        }
    };

    // =====================================
    // 4.4. Успешный ответ или HTTP-ошибка
    // =====================================

    xhr.onload = function() {

        httpStatus.textContent = xhr.status;

        console.log("HTTP-статус:", xhr.status);

        // Проверяем успешность HTTP-ответа
        if (xhr.status >= 200 && xhr.status < 300) {

            showMessage("Запрос выполнен успешно.");

            let responseData = null;

            // DELETE может вернуть пустой ответ
            if (xhr.responseText.trim() !== "") {

                try {
                    responseData = JSON.parse(xhr.responseText);

                } catch (error) {

                    showMessage(
                        "Ошибка обработки ответа сервера.",
                        "error"
                    );

                    console.error(error);
                    return;
                }
            }

            // Выполняем действие после успешного ответа
            if (typeof onSuccess === "function") {
                onSuccess(responseData);
            }

        } else {

            // Обработка HTTP-ошибок
            if (xhr.status === 404) {

                showMessage(
                    "Ресурс не найден (404).",
                    "error"
                );

            } else if (xhr.status >= 500 && xhr.status <= 599) {

                showMessage(
                    "Ошибка сервера (" + xhr.status + ").",
                    "error"
                );

            } else {

                showMessage(
                    "Ошибка HTTP: " + xhr.status,
                    "error"
                );
            }

            console.error("HTTP-ошибка:", xhr.status);
        }
    };

    // =====================================
    // 4.5. Сетевая ошибка
    // =====================================

    xhr.onerror = function() {

        httpStatus.textContent = "Сетевая ошибка";

        showMessage(
            "Не удалось подключиться к серверу.",
            "error"
        );

        console.error("Ошибка сети.");
    };

    // =====================================
    // 4.6. Превышение времени ожидания
    // =====================================

    xhr.ontimeout = function() {

        httpStatus.textContent = "Тайм-аут";

        showMessage(
            "Время ожидания ответа истекло.",
            "error"
        );

        console.error("Тайм-аут запроса.");
    };

    // =====================================
    // 4.7. Завершение запроса
    // =====================================

    xhr.onloadend = function() {

        const duration = performance.now() - startTime;

        requestTime.textContent =
            duration.toFixed(2) + " мс";

        console.log(
            "Время выполнения:",
            duration.toFixed(2),
            "мс"
        );

        progressBar.hidden = true;

        if (xhr.status >= 200 && xhr.status < 300) {
            progressText.textContent = "Загрузка завершена.";
        }
    };

    // =====================================
    // 4.8. Отправка запроса
    // =====================================

    if (data !== null) {

        xhr.send(JSON.stringify(data));

    } else {

        xhr.send();
    }

    return xhr;
}


// =====================================
// 5. Загрузка списка студентов — GET
// =====================================

function loadStudents() {

    sendRequest(
        "GET",
        API_URL,
        null,

        function(data) {

            // Проверяем, что сервер вернул массив
            if (!Array.isArray(data)) {

                showMessage(
                    "Сервер вернул некорректные данные.",
                    "error"
                );

                return;
            }

            students = data;

            console.log("Список пользователей:", students);

            console.log(
                "Количество пользователей:",
                students.length
            );

            // Выводим имена в консоль
            students.forEach(function(student) {
                console.log(student.name);
            });

            renderStudents();

            showMessage(
                "Данные загружены. Количество пользователей: " +
                students.length
            );
        }
    );
}


// =====================================
// 6. Создание карточек студентов
// =====================================

function renderStudents() {

    studentList.replaceChildren();

    if (students.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent =
            "Список студентов пуст.";

        studentList.append(emptyMessage);

        return;
    }

    students.forEach(function(student) {

        const card = document.createElement("div");

        card.className = "student-card";

        // Имя
        const title = document.createElement("h3");

        title.textContent = student.name;

        // Email
        const email = document.createElement("p");

        email.textContent = "Email: " + student.email;

        // Город
        const city = document.createElement("p");

        city.textContent =
            "Город: " +
            (student.address?.city || "Не указан");

        // Кнопка подробной информации
        const detailsButton = document.createElement("button");

        detailsButton.textContent = "Подробнее";

        detailsButton.addEventListener("click", function() {
            loadStudentDetails(student.id);
        });

        // Кнопка редактирования
        const editButton = document.createElement("button");

        editButton.textContent = "Редактировать";
        editButton.className = "edit-button";

        editButton.addEventListener("click", function() {
            openEditForm(student.id);
        });

        // Кнопка удаления
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Удалить";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.id);
        });

        card.append(
            title,
            email,
            city,
            detailsButton,
            editButton,
            deleteButton
        );

        studentList.append(card);
    });
}


// =====================================
// 7. Подробная информация — GET по ID
// =====================================

function loadStudentDetails(id) {

    sendRequest(
        "GET",
        API_URL + "/" + id,
        null,

        function(student) {

            if (
                !student ||
                !student.id
            ) {

                showMessage(
                    "Пользователь не найден.",
                    "error"
                );

                return;
            }

            studentDetails.replaceChildren();

            // Имя
            const name = document.createElement("p");

            name.textContent = "Имя: " + student.name;

            // Телефон
            const phone = document.createElement("p");

            phone.textContent = "Телефон: " + student.phone;

            // Email
            const email = document.createElement("p");

            email.textContent = "Email: " + student.email;

            // Компания
            const company = document.createElement("p");

            company.textContent =
                "Компания: " +
                (student.company?.name || "Не указана");

            // Город
            const city = document.createElement("p");

            city.textContent =
                "Город: " +
                (student.address?.city || "Не указан");

            studentDetails.append(
                name,
                phone,
                email,
                company,
                city
            );

            detailsPanel.hidden = false;
        }
    );
}


// =====================================
// 8. Закрытие подробной информации
// =====================================

closeDetailsButton.addEventListener("click", function() {

    detailsPanel.hidden = true;

    studentDetails.replaceChildren();
});


// =====================================
// 9. Добавление студента — POST
// =====================================

function addStudent(student) {

    sendRequest(
        "POST",
        API_URL,
        student,

        function(response) {

            // JSONPlaceholder возвращает созданный объект
            // с тестовым ID
            const newStudent = {
                ...student,
                id: response.id || Date.now(),
                address: {
                    city: "Не указан"
                }
            };

            // Добавляем пользователя в локальный массив
            students.push(newStudent);

            renderStudents();

            showMessage(
                "Студент успешно добавлен. HTTP-статус: 201."
            );

            studentForm.reset();
        }
    );
}


// =====================================
// 10. Обработка формы добавления
// =====================================

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentName.value.trim();

    const email = studentEmail.value.trim();

    // Проверка имени
    if (name.length < 2) {

        showMessage(
            "Имя должно содержать минимум 2 символа.",
            "error"
        );

        return;
    }

    // Проверка email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        showMessage(
            "Введите корректный email.",
            "error"
        );

        return;
    }

    const newStudent = {
        name: name,
        email: email,
        username: name.replace(/\s+/g, ""),
        phone: "",
        website: "",
        address: {
            city: "Не указан"
        },
        company: {
            name: "Не указана"
        }
    };

    addStudent(newStudent);
});


// =====================================
// 11. Открытие формы редактирования
// =====================================

function openEditForm(id) {

    const student = students.find(function(item) {
        return item.id === id;
    });

    if (!student) {

        showMessage(
            "Студент не найден.",
            "error"
        );

        return;
    }

    currentEditId = id;

    editName.value = student.name;
    editEmail.value = student.email;

    editPanel.hidden = false;

    editPanel.scrollIntoView({
        behavior: "smooth"
    });
}


// =====================================
// 12. Редактирование студента — PUT
// =====================================

editForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (currentEditId === null) {
        return;
    }

    const student = students.find(function(item) {
        return item.id === currentEditId;
    });

    if (!student) {

        showMessage(
            "Студент не найден.",
            "error"
        );

        return;
    }

    const updatedStudent = {
        ...student,
        name: editName.value.trim(),
        email: editEmail.value.trim()
    };

    if (updatedStudent.name.length < 2) {

        showMessage(
            "Введите корректное имя.",
            "error"
        );

        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(updatedStudent.email)) {

        showMessage(
            "Введите корректный email.",
            "error"
        );

        return;
    }

    sendRequest(
        "PUT",
        API_URL + "/" + currentEditId,
        updatedStudent,

        function(response) {

            // Обновляем локальный массив
            const index = students.findIndex(function(item) {
                return item.id === currentEditId;
            });

            if (index !== -1) {

                students[index] = {
                    ...updatedStudent,
                    ...response,
                    id: currentEditId
                };
            }

            renderStudents();

            editPanel.hidden = true;

            currentEditId = null;

            showMessage("Данные студента успешно обновлены.");
        }
    );
});


// =====================================
// 13. Отмена редактирования
// =====================================

cancelEditButton.addEventListener("click", function() {

    editPanel.hidden = true;

    currentEditId = null;

    editForm.reset();
});


// =====================================
// 14. Удаление студента — DELETE
// =====================================

function deleteStudent(id) {

    const student = students.find(function(item) {
        return item.id === id;
    });

    if (!student) {

        showMessage(
            "Студент не найден.",
            "error"
        );

        return;
    }

    const confirmed = confirm(
        "Вы действительно хотите удалить " +
        student.name + "?"
    );

    if (!confirmed) {
        return;
    }

    sendRequest(
        "DELETE",
        API_URL + "/" + id,
        null,

        function() {

            // Удаляем студента только после успешного ответа
            students = students.filter(function(item) {
                return item.id !== id;
            });

            renderStudents();

            showMessage(
                "Студент успешно удалён."
            );
        }
    );
}


// =====================================
// 15. Повторный запрос
// =====================================


retryButton.addEventListener("click", function() {
    loadStudents();
});

// =====================================
// 16. Кнопка загрузки студентов
// =====================================

loadButton.addEventListener("click", loadStudents);


// =====================================
// 17. Первоначальная загрузка
// =====================================

// Загружаем список автоматически
// при открытии страницы

loadStudents();