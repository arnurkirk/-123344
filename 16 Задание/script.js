// =====================================
// 1. Адреса API и переменные
// =====================================

const API_URL = "https://jsonplaceholder.typicode.com";

let students = [];
let materials = [];
let tasks = [];

let attemptCount = 0;
const maxAttempts = 3;

let serverAvailable = true;

// =====================================
// 2. Получение HTML-элементов
// =====================================

const loadButton = document.getElementById("loadButton");
const retryButton = document.getElementById("retryButton");

const studentList = document.getElementById("studentList");
const materialsList = document.getElementById("materialsList");
const tasksList = document.getElementById("tasksList");

const loadingStatus = document.getElementById("loadingStatus");
const errorMessage = document.getElementById("errorMessage");
const attemptInfo = document.getElementById("attemptInfo");

const usersStatus = document.getElementById("usersStatus");
const postsStatus = document.getElementById("postsStatus");
const todosStatus = document.getElementById("todosStatus");

const connectionButton = document.getElementById("connectionButton");
const stateButton = document.getElementById("stateButton");
const promiseResult = document.getElementById("promiseResult");

const settledButton = document.getElementById("settledButton");
const settledResult = document.getElementById("settledResult");


// =====================================
// 3. Вывод сообщений
// =====================================

function showStatus(element, text, type = "") {
    element.textContent = text;
    element.className = "status";

    if (type) {
        element.classList.add(type);
    }
}

function showError(text) {
    errorMessage.textContent = text;
}


// =====================================
// 4. Задержка через Promise
// =====================================

function delay(ms) {
    return new Promise(function(resolve) {
        setTimeout(resolve, ms);
    });
}


// =====================================
// 5. Собственный Promise подключения
// =====================================

function checkConnection() {

    promiseResult.textContent = "Проверка подключения...";

    const connection = new Promise(function(resolve, reject) {

        setTimeout(function() {

            resolve("Подключение установлено.");

        }, 2000);

    });

    connection
        .then(function(result) {

            promiseResult.textContent = result;

            console.log(result);

        })
        .catch(function(error) {

            promiseResult.textContent = error.message;

        });
}

connectionButton.addEventListener("click", checkConnection);


// =====================================
// 6. Проверка состояний Promise
// =====================================

function checkServer() {

    const check = new Promise(function(resolve, reject) {

        if (serverAvailable) {

            resolve("Сервер доступен.");

        } else {

            reject(new Error("Сервер недоступен."));

        }

    });

    check
        .then(function(result) {

            promiseResult.textContent = result;

            console.log(result);

        })
        .catch(function(error) {

            promiseResult.textContent = error.message;

            console.error(error.message);

        });

    // Меняем состояние для следующей проверки
    serverAvailable = !serverAvailable;
}

stateButton.addEventListener("click", checkServer);


// =====================================
// 7. Универсальная загрузка API
// =====================================

function fetchData(url, statusElement, label) {

    showStatus(statusElement, "Загрузка...", "loading");

    return fetch(url)

        .then(function(response) {

            if (!response.ok) {

                throw new Error(
                    label + ": HTTP-ошибка " + response.status
                );

            }

            return response.json();

        })

        .then(function(data) {

            showStatus(
                statusElement,
                "Успешно загружено",
                "success"
            );

            return data;

        })

        .catch(function(error) {

            showStatus(
                statusElement,
                "Ошибка загрузки",
                "error"
            );

            throw error;

        });
}


// =====================================
// 8. Отображение студентов
// =====================================

function renderStudents() {

    studentList.replaceChildren();

    students.forEach(function(student) {

        const card = document.createElement("div");

        card.className = "data-card";

        const title = document.createElement("h3");

        title.textContent = student.name;

        const email = document.createElement("p");

        email.textContent = "Email: " + student.email;

        const grade = document.createElement("p");

        grade.textContent = "Оценка: не выставлена";

        card.append(title, email, grade);

        studentList.append(card);

    });

}


// =====================================
// 9. Отображение учебных материалов
// =====================================

function renderMaterials() {

    materialsList.replaceChildren();

    materials.forEach(function(material) {

        const card = document.createElement("div");

        card.className = "data-card";

        const title = document.createElement("h3");

        title.textContent = material.title;

        const description = document.createElement("p");

        description.textContent = material.body;

        card.append(title, description);

        materialsList.append(card);

    });

}


// =====================================
// 10. Отображение учебных заданий
// =====================================

function renderTasks() {

    tasksList.replaceChildren();

    tasks.forEach(function(task) {

        const card = document.createElement("div");

        card.className = "data-card";

        const title = document.createElement("h3");

        title.textContent = "Задание №" + task.id;

        const description = document.createElement("p");

        description.textContent = task.title;

        const status = document.createElement("p");

        status.textContent = task.completed
            ? "Статус: Выполнено"
            : "Статус: Не выполнено";

        card.append(title, description, status);

        tasksList.append(card);

    });

}


// =====================================
// 11. Преобразование пользователей
// =====================================

function convertUsers(users) {

    return users.slice(0, 5).map(function(user) {

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            grade: null
        };

    });

}


// =====================================
// 12. Загрузка студентов через цепочку then
// =====================================

function loadStudents() {

    showStatus(usersStatus, "Загрузка...", "loading");

    fetchData(
        API_URL + "/users",
        usersStatus,
        "Студенты"
    )

        .then(function(users) {

            // Берём первые пять записей
            return users.slice(0, 5);

        })

        .then(function(users) {

            // Преобразуем пользователей
            return convertUsers(users);

        })

        .then(function(convertedStudents) {

            students = convertedStudents;

            renderStudents();

            console.log("Студенты:", students);

            showMessage("Загрузка студентов завершена.");

        })

        .catch(function(error) {

            showError(error.message);

            console.error(error);

        });
}


// =====================================
// 13. Общая функция сообщения
// =====================================

function showMessage(text) {

    loadingStatus.textContent = text;

    loadingStatus.className = "status success";

}


// =====================================
// 14. Загрузка трёх источников — Promise.all
// =====================================

function loadAllData() {

    errorMessage.textContent = "";

    showStatus(usersStatus, "Загрузка...", "loading");
    showStatus(postsStatus, "Загрузка...", "loading");
    showStatus(todosStatus, "Загрузка...", "loading");

    loadingStatus.textContent = "Загрузка трёх источников...";
    loadingStatus.className = "status loading";

    return Promise.all([

        fetchData(
            API_URL + "/users",
            usersStatus,
            "Студенты"
        ),

        fetchData(
            API_URL + "/posts",
            postsStatus,
            "Материалы"
        ),

        fetchData(
            API_URL + "/todos",
            todosStatus,
            "Задания"
        )

    ])

        .then(function(results) {

            const [users, posts, todos] = results;

            // Берём первые пять пользователей
            students = convertUsers(users);

            // Берём первые десять публикаций
            materials = posts.slice(0, 10);

            // Берём первые десять заданий
            tasks = todos.slice(0, 10);

            renderStudents();

            renderMaterials();

            renderTasks();

            loadingStatus.textContent =
                "Все данные успешно загружены.";

            loadingStatus.className = "status success";

            console.log("Количество студентов:", users.length);

            console.log("Количество материалов:", posts.length);

            console.log("Количество заданий:", todos.length);

            console.log("Promise.all: все запросы завершены.");

        })

        .catch(function(error) {

            loadingStatus.textContent =
                "Не удалось загрузить все данные.";

            loadingStatus.className = "status error";

            showError(error.message);

            console.error("Ошибка Promise.all:", error);

            throw error;

        });
}


// =====================================
// 15. Автоматические повторные попытки
// =====================================

async function loadWithRetry() {

    attemptCount = 0;

    retryButton.hidden = true;

    loadButton.disabled = true;

    errorMessage.textContent = "";

    try {

        while (attemptCount < maxAttempts) {

            attemptCount++;

            attemptInfo.textContent =
                "Попытка: " + attemptCount + " из " + maxAttempts;

            console.log(
                "Попытка загрузки:",
                attemptCount
            );

            try {

                await loadAllData();

                // Если загрузка успешна
                loadingStatus.textContent =
                    "Загрузка успешно завершена.";

                loadingStatus.className = "status success";

                return;

            } catch (error) {

                console.error(
                    "Ошибка попытки:",
                    attemptCount,
                    error.message
                );

                if (attemptCount < maxAttempts) {

                    loadingStatus.textContent =
                        "Ошибка. Повторная попытка через 1 секунду...";

                    loadingStatus.className = "status loading";

                    await delay(1000);

                }

            }

        }

        // Если все три попытки неудачны
        loadingStatus.textContent =
            "Все три попытки загрузки завершились ошибкой.";

        loadingStatus.className = "status error";

        showError(
            "Проверьте подключение к интернету и попробуйте снова."
        );

        retryButton.hidden = false;

    } finally {

        loadButton.disabled = false;

    }

}


// =====================================
// 16. Кнопки загрузки и повторения
// =====================================

loadButton.addEventListener("click", function() {

    loadWithRetry();

});

retryButton.addEventListener("click", function() {

    loadWithRetry();

});


// =====================================
// 17. Promise.allSettled
// =====================================

function loadWithAllSettled() {

    settledResult.replaceChildren();

    const requests = [

        fetchData(
            API_URL + "/users",
            usersStatus,
            "Студенты"
        ),

        fetchData(
            API_URL + "/posts",
            postsStatus,
            "Материалы"
        ),

        // Специально неправильный адрес
        fetchData(
            API_URL + "/wrong-address",
            todosStatus,
            "Задания"
        )

    ];

    Promise.allSettled(requests)

        .then(function(results) {

            results.forEach(function(result, index) {

                const item = document.createElement("p");

                const names = [
                    "Студенты",
                    "Материалы",
                    "Задания"
                ];

                if (result.status === "fulfilled") {

                    item.textContent =
                        names[index] + ": данные успешно получены.";

                    item.className = "success";

                    console.log(
                        names[index],
                        result.value
                    );

                } else {

                    item.textContent =
                        names[index] + ": " + result.reason.message;

                    item.className = "error";

                    console.error(
                        names[index],
                        result.reason
                    );

                }

                settledResult.append(item);

            });

        });

}

settledButton.addEventListener("click", loadWithAllSettled);


// =====================================
// 18. Альтернативная загрузка async/await
// =====================================

async function loadStudentsAsync() {

    showStatus(usersStatus, "Загрузка...", "loading");

    loadingStatus.textContent =
        "Загрузка студентов через async/await...";

    loadingStatus.className = "status loading";

    loadButton.disabled = true;

    try {

        const response = await fetch(
            API_URL + "/users"
        );

        if (!response.ok) {

            throw new Error(
                "Ошибка HTTP: " + response.status
            );

        }

        const users = await response.json();

        students = convertUsers(users);

        renderStudents();

        showStatus(
            usersStatus,
            "Успешно загружено",
            "success"
        );

        loadingStatus.textContent =
            "Студенты загружены через async/await.";

        loadingStatus.className = "status success";

        console.log("Студенты async/await:", students);

    } catch (error) {

        showStatus(
            usersStatus,
            "Ошибка загрузки",
            "error"
        );

        loadingStatus.textContent =
            "Не удалось загрузить студентов.";

        loadingStatus.className = "status error";

        showError(error.message);

        console.error(error);

    } finally {

        loadButton.disabled = false;

        console.log(
            "Загрузка async/await завершена."
        );

    }

}


// =====================================
// 19. Первоначальная загрузка
// =====================================

loadWithRetry();