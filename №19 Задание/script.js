
// =====================================
// 1. Настройки проекта
// =====================================

const API_URL = "https://jsonplaceholder.typicode.com";

let students = [];
let controller = null;

// Получаем элементы HTML

const loadButton = document.getElementById("loadButton");
const limitSelect = document.getElementById("limitSelect");
const studentList = document.getElementById("studentList");
const responseInfo = document.getElementById("responseInfo");

const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const sendButton = document.getElementById("sendButton");

const cancelButton = document.getElementById("cancelButton");
const message = document.getElementById("message");
const loader = document.getElementById("loader");

const addForm = document.getElementById("addForm");
const editForm = document.getElementById("editForm");

const editId = document.getElementById("editId");
const editName = document.getElementById("editName");
const editEmail = document.getElementById("editEmail");

const patchButton = document.getElementById("patchButton");
const putButton = document.getElementById("putButton");

const testErrorButton = document.getElementById("testErrorButton");
const requestButton = document.getElementById("requestButton");


// =====================================
// 2. Вывод сообщений
// =====================================

function showMessage(text, type = "info") {
    message.textContent = text;
    message.className = "message " + type;
}

function clearMessage() {
    message.textContent = "";
    message.className = "message";
}


// =====================================
// 3. Отображение технической информации
// =====================================

function showResponseInfo(response) {
    const contentType = response.headers.get("content-type");
    const date = response.headers.get("date");
    const server = response.headers.get("server");

    responseInfo.replaceChildren();

    const information = [
        ["HTTP-статус", response.status],
        ["Статус текстом", response.statusText],
        ["Успешный ответ", response.ok ? "Да" : "Нет"],
        ["URL запроса", response.url],
        ["Content-Type", contentType || "Не указан"],
        ["Date", date || "Недоступен"],
        ["Server", server || "Недоступен"]
    ];

    information.forEach(([name, value]) => {
        const p = document.createElement("p");

        const strong = document.createElement("strong");
        strong.textContent = name + ": ";

        p.append(strong, document.createTextNode(value));

        responseInfo.appendChild(p);
    });

    console.log("Объект Response:", response);
    console.log("Статус:", response.status);
    console.log("Статус текстом:", response.statusText);
    console.log("Успешный ответ:", response.ok);
    console.log("URL:", response.url);

    console.log("Все заголовки ответа:");

    response.headers.forEach((value, key) => {
        console.log(key + ": " + value);
    });
}


// =====================================
// 4. Универсальная функция GET
// =====================================

async function getData(url, options = {}) {
    try {
        const response = await fetch(url, options);

        showResponseInfo(response);

        if (!response.ok) {
            throw new Error("Ошибка HTTP: " + response.status);
        }

        const contentType = response.headers.get("content-type");

        if (!contentType || !contentType.includes("application/json")) {
            throw new Error("Сервер вернул не JSON");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("Ошибка запроса:", error.message);

        throw error;
    }
}


// =====================================
// 5. Создание карточек студентов
// =====================================

function renderStudents() {
    studentList.replaceChildren();

    if (students.length === 0) {
        const p = document.createElement("p");
        p.textContent = "Студентов пока нет.";
        studentList.appendChild(p);
        return;
    }

    students.forEach(student => {
        const card = document.createElement("div");
        card.className = "student-card";

        const title = document.createElement("h3");
        title.textContent = student.name;

        const id = document.createElement("p");
        id.textContent = "ID: " + student.id;

        const email = document.createElement("p");
        email.textContent = "Email: " + student.email;

        const buttons = document.createElement("div");
        buttons.className = "card-buttons";

        const editButton = document.createElement("button");
        editButton.textContent = "Редактировать";

        editButton.addEventListener("click", () => {
            editId.value = student.id;
            editName.value = student.name;
            editEmail.value = student.email;

            editForm.scrollIntoView({
                behavior: "smooth"
            });
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Удалить";
        deleteButton.className = "danger";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        buttons.append(editButton, deleteButton);

        card.append(title, id, email, buttons);

        studentList.appendChild(card);
    });
}


// =====================================
// 6. Загрузка студентов через GET
// =====================================

async function loadStudents() {
    if (controller) {
        controller.abort();
    }

    // Для каждого запроса создаём новый контроллер

    controller = new AbortController();

    const currentController = controller;

    const limit = Number(limitSelect.value);

    const params = new URLSearchParams({
        _limit: limit
    });

    const url = new URL(API_URL + "/users");
    url.search = params.toString();

    // Показываем загрузку

    loader.classList.remove("hidden");
    loadButton.disabled = true;
    cancelButton.disabled = false;

    clearMessage();

    try {
        showMessage("Загружаем студентов...", "info");

        // Создаём объект Request

        const request = new Request(url.toString(), {
            method: "GET",
            signal: currentController.signal
        });

        console.log("Объект Request:", request);

        // Отправляем запрос

        const data = await getData(request.url, {
            method: request.method,
            signal: request.signal
        });

        students = data;

        renderStudents();

        showMessage(
            "Успешно загружено студентов: " + students.length,
            "success"
        );

        console.log("Массив пользователей:", data);
        console.log("Количество записей:", data.length);

    } catch (error) {
        if (error.name === "AbortError") {
            showMessage("Загрузка отменена пользователем.", "info");
            console.log("Запрос отменён.");
        } else {
            showMessage(error.message, "error");
        }

    } finally {
        loader.classList.add("hidden");

        loadButton.disabled = false;
        cancelButton.disabled = true;

        if (controller === currentController) {
            controller = null;
        }
    }
}


// =====================================
// 7. Отмена загрузки
// =====================================

function cancelLoading() {
    if (controller) {
        controller.abort();
        showMessage("Отправлена команда отмены запроса.", "info");
    }
}


// =====================================
// 8. Добавление студента через POST
// =====================================

async function addStudent(event) {
    event.preventDefault();

    const name = studentName.value.trim();
    const email = studentEmail.value.trim();

    if (!name || !email) {
        showMessage("Заполните все поля.", "error");
        return;
    }

    sendButton.disabled = true;

    try {
        const newStudent = {
            name: name,
            email: email
        };

        const response = await fetch(API_URL + "/users", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newStudent)
        });

        showResponseInfo(response);

        if (!response.ok) {
            throw new Error("Ошибка POST: " + response.status);
        }

        if (response.status !== 201) {
            console.warn("Ожидался статус 201 Created.");
        }

        const result = await response.json();

        console.log("Созданный студент:", result);

        // Добавляем в локальный массив

        students.push(result);

        renderStudents();

        addForm.reset();

        showMessage(
            "Студент добавлен! Присвоенный ID: " + result.id,
            "success"
        );

    } catch (error) {
        showMessage(error.message, "error");

    } finally {
        sendButton.disabled = false;
    }
}


// =====================================
// 9. Изменение студента через PATCH
// =====================================

async function updateStudentPatch(event) {
    event.preventDefault();

    const id = Number(editId.value);
    const name = editName.value.trim();
    const email = editEmail.value.trim();

    if (!id || !name || !email) {
        showMessage("Заполните все поля редактирования.", "error");
        return;
    }

    try {
        const response = await fetch(API_URL + "/users/" + id, {
            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email
            })
        });

        showResponseInfo(response);

        if (!response.ok) {
            throw new Error("Ошибка PATCH: " + response.status);
        }

        const updatedStudent = await response.json();

        // Обновляем локальный массив

        const index = students.findIndex(student => student.id === id);

        if (index !== -1) {
            students[index] = {
                ...students[index],
                ...updatedStudent
            };
        } else {
            showMessage(
                "Студент обновлён на сервере, но отсутствует в текущем списке.",
                "info"
            );
            return;
        }

        renderStudents();

        showMessage("Данные студента изменены через PATCH.", "success");

    } catch (error) {
        showMessage(error.message, "error");
    }
}


// =====================================
// 10. Изменение студента через PUT
// =====================================

async function updateStudentPut() {
    const id = Number(editId.value);
    const name = editName.value.trim();
    const email = editEmail.value.trim();

    if (!id || !name || !email) {
        showMessage("Заполните все поля редактирования.", "error");
        return;
    }

    const currentStudent = students.find(student => student.id === id);

    if (!currentStudent) {
        showMessage("Студент с таким ID не найден в списке.", "error");
        return;
    }

    try {
        // Передаём полный объект пользователя

        const fullStudent = {
            ...currentStudent,
            name: name,
            email: email
        };

        const response = await fetch(API_URL + "/users/" + id, {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(fullStudent)
        });

        showResponseInfo(response);

        if (!response.ok) {
            throw new Error("Ошибка PUT: " + response.status);
        }

        const updatedStudent = await response.json();

        const index = students.findIndex(student => student.id === id);

        if (index !== -1) {
            students[index] = updatedStudent;
        }

        renderStudents();

        showMessage("Данные полностью отправлены через PUT.", "success");

    } catch (error) {
        showMessage(error.message, "error");
    }
}


// =====================================
// 11. Удаление студента через DELETE
// =====================================

async function deleteStudent(id) {
    const confirmed = confirm(
        "Вы действительно хотите удалить студента?"
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(API_URL + "/users/" + id, {
            method: "DELETE"
        });

        showResponseInfo(response);

        if (!response.ok) {
            throw new Error("Ошибка удаления: " + response.status);
        }

        // Удаляем студента из локального массива

        students = students.filter(student => student.id !== id);

        renderStudents();

        showMessage(
            "Студент с ID " + id + " успешно удалён.",
            "success"
        );

    } catch (error) {
        showMessage(error.message, "error");
    }
}


// =====================================
// 12. Проверка несуществующего ресурса
// =====================================

async function testError() {
    try {
        showMessage("Проверяем несуществующий ресурс...", "info");

        await getData(API_URL + "/wrong-resource");

    } catch (error) {
        showMessage(
            "Ожидаемая ошибка: " + error.message,
            "error"
        );
    }
}


// =====================================
// 13. Отдельная демонстрация Request
// =====================================

async function testRequest() {
    try {
        const request = new Request(API_URL + "/users", {
            method: "GET"
        });

        console.log("Подготовленный Request:", request);

        const response = await fetch(request);

        showResponseInfo(response);

        if (!response.ok) {
            throw new Error("Ошибка HTTP: " + response.status);
        }

        const data = await response.json();

        console.log("Данные через Request:", data);

        showMessage(
            "Объект Request успешно создан и выполнен. Получено записей: " +
            data.length,
            "success"
        );

    } catch (error) {
        showMessage(error.message, "error");
    }
}


// =====================================
// 14. Обработчики событий
// =====================================

loadButton.addEventListener("click", loadStudents);

cancelButton.addEventListener("click", cancelLoading);

addForm.addEventListener("submit", addStudent);

editForm.addEventListener("submit", updateStudentPatch);

putButton.addEventListener("click", updateStudentPut);

testErrorButton.addEventListener("click", testError);

requestButton.addEventListener("click", testRequest);
