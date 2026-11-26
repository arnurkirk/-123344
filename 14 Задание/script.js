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
// 2. Получение HTML-элементов
// =====================================

let pageTitle = document.getElementById("pageTitle");

let studentList = document.getElementById("studentList");

let nameInput = document.getElementById("studentName");

let gradeInput = document.getElementById("studentGrade");

let statistics = document.getElementById("statistics");

let notification = document.getElementById("notification");


// =====================================
// 3. Отображение студентов
// =====================================

function renderStudents() {

    studentList.replaceChildren();

    students.forEach(student => {

        let card = document.createElement("div");

        card.classList.add("student-card");

        if (student.grade >= 50) {
            card.classList.add("passed");
        } else {
            card.classList.add("failed");
        }

        let name = document.createElement("h3");

        name.textContent = student.name;

        let grade = document.createElement("p");

        grade.textContent = "Оценка: " + student.grade;

        card.append(name, grade);

        studentList.append(card);
    });

    updateStatistics();
}


// =====================================
// 4. Обновление статистики
// =====================================

function updateStatistics() {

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

    statistics.textContent =
        `Всего: ${total} | Сдали: ${passed} | Пересдача: ${failed} | Средняя оценка: ${average}`;
}


// =====================================
// 5. Добавление студента
// =====================================

function addStudent() {

    let name = nameInput.value.trim();

    let gradeValue = gradeInput.value;

    let grade = Number(gradeValue);

    if (name === "") {
        showNotification("Введите имя студента!");
        return;
    }

    if (
        gradeValue.trim() === "" ||
        !Number.isFinite(grade) ||
        grade < 0 ||
        grade > 100
    ) {
        showNotification("Оценка должна быть от 0 до 100!");
        return;
    }

    let newId = students.length > 0
        ? Math.max(...students.map(student => student.id)) + 1
        : 1;

    students.push({
        id: newId,
        name: name,
        grade: grade
    });

    nameInput.value = "";

    gradeInput.value = "";

    renderStudents();

    showNotification("Студент успешно добавлен");
}


// =====================================
// 6. Информация об окне — window
// =====================================

function showWindowInfo() {

    let width = window.innerWidth;

    let height = window.innerHeight;

    document.getElementById("windowInfo").textContent =
        `Ширина окна: ${width}px | Высота окна: ${height}px`;
}

// Обновление информации при изменении размера окна

window.addEventListener("resize", showWindowInfo);


// =====================================
// 7. Информация об адресе — location
// =====================================

function showLocationInfo() {

    let href = location.href;

    let protocol = location.protocol;

    let hostname = location.hostname;

    let pathname = location.pathname;

    document.getElementById("locationInfo").textContent =
        `Полный адрес: ${href}
         | Протокол: ${protocol}
         | Хост: ${hostname || "не указан"}
         | Путь: ${pathname}`;
}


// =====================================
// 8. Информация об устройстве — screen
// =====================================

function showDeviceInfo() {

    let screenWidth = screen.width;

    let screenHeight = screen.height;

    let availableWidth = screen.availWidth;

    let availableHeight = screen.availHeight;

    let language = navigator.language;

    let online = navigator.onLine;

    let browser = navigator.userAgent;

    let connectionStatus = online
        ? "Подключение есть"
        : "Нет подключения к сети";

    document.getElementById("deviceInfo").textContent =
        `Экран: ${screenWidth} × ${screenHeight}px
         | Доступная область: ${availableWidth} × ${availableHeight}px
         | Язык браузера: ${language}
         | Состояние сети: ${connectionStatus}
         | Браузер: ${browser}`;
}


// =====================================
// 9. Проверка интернет-соединения
// =====================================

window.addEventListener("online", function() {

    showDeviceInfo();

    showNotification("Подключение к сети восстановлено");
});


window.addEventListener("offline", function() {

    showDeviceInfo();

    showNotification("Внимание! Нет подключения к сети");
});


// =====================================
// 10. Информация об истории — history
// =====================================

function showHistoryInfo() {

    document.getElementById("historyInfo").textContent =
        "Количество записей в истории браузера: " + history.length;
}


// =====================================
// 11. Приветствие — alert() и prompt()
// =====================================

let workStarted = false;

function startWork() {

    if (workStarted) {
        showNotification("Работа уже начата");
        return;
    }

    alert("Добро пожаловать в электронный журнал!");

    let teacherName = prompt("Введите имя преподавателя:");

    if (teacherName === null || teacherName.trim() === "") {

        showNotification("Имя преподавателя не указано");

        return;
    }

    pageTitle.textContent =
        "Электронный журнал — преподаватель: " + teacherName.trim();

    workStarted = true;

    showNotification("Работа началась!");
}


// =====================================
// 12. Очистка журнала — confirm()
// =====================================

function clearJournal() {

    let answer = confirm(
        "Вы действительно хотите удалить всех студентов?"
    );

    if (answer) {

        students = [];

        renderStudents();

        showNotification("Журнал успешно очищен");

    } else {

        showNotification("Очистка отменена");
    }
}


// =====================================
// 13. Отложенные уведомления — setTimeout()
// =====================================

let notificationTimeout = null;

function showNotification(text) {

    // Отменяем предыдущий таймер

    if (notificationTimeout !== null) {
        clearTimeout(notificationTimeout);
    }

    // Создаём новое уведомление

    notification.replaceChildren();

    let message = document.createElement("div");

    message.classList.add("notification-message");

    message.textContent = text;

    notification.prepend(message);

    // Через 3 секунды скрываем уведомление

    notificationTimeout = setTimeout(function() {

        notification.replaceChildren();

        notificationTimeout = null;

    }, 3000);
}


// =====================================
// 14. Отмена скрытия уведомления
// =====================================

function cancelNotification() {

    if (notificationTimeout !== null) {

        clearTimeout(notificationTimeout);

        notificationTimeout = null;

        showNotification("Автоматическое скрытие отменено");

    } else {

        showNotification("Нет активного таймера уведомления");
    }
}


// =====================================
// 15. Время работы — setInterval()
// =====================================

let seconds = 0;

let sessionInterval = null;


// Форматирование времени

function formatTime(value) {

    let minutes = Math.floor(value / 60);

    let remainingSeconds = value % 60;

    return String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0");
}


// Обновление времени на странице

function updateSessionTime() {

    document.getElementById("sessionTime").textContent =
        formatTime(seconds);
}


// Запуск таймера

function startSessionTimer() {

    // Не допускаем повторный запуск интервала

    if (sessionInterval !== null) {
        return;
    }

    sessionInterval = setInterval(function() {

        seconds++;

        updateSessionTime();

    }, 1000);
}


// Остановка таймера

function stopSessionTimer() {

    if (sessionInterval !== null) {

        clearInterval(sessionInterval);

        sessionInterval = null;

        showNotification("Таймер остановлен");
    }
}


// Продолжение таймера

function continueSessionTimer() {

    if (sessionInterval === null) {

        startSessionTimer();

        showNotification("Таймер продолжен");
    }
}


// =====================================
// 16. Обратный отсчёт — 5 минут
// =====================================

let countdownSeconds = 300;

let countdownInterval = null;


// Отображение обратного отсчёта

function updateCountdown() {

    document.getElementById("timer").textContent =
        formatTime(countdownSeconds);
}


// Запуск обратного отсчёта

function startCountdown() {

    if (countdownInterval !== null) {
        return;
    }

    if (countdownSeconds <= 0) {

        countdownSeconds = 300;

        updateCountdown();
    }

    countdownInterval = setInterval(function() {

        countdownSeconds--;

        updateCountdown();

        if (countdownSeconds <= 0) {

            clearInterval(countdownInterval);

            countdownInterval = null;

            showNotification("Время вышло");
        }

    }, 1000);
}


// Остановка обратного отсчёта

function stopCountdown() {

    if (countdownInterval !== null) {

        clearInterval(countdownInterval);

        countdownInterval = null;

        showNotification("Обратный отсчёт остановлен");
    }
}


// =====================================
// 17. Переходы между страницами
// =====================================

// Открытие справки

document.getElementById("helpButton").addEventListener("click", function() {

    location.assign("help.html");
});


// Возврат назад

document.getElementById("backButton").addEventListener("click", function() {

    history.back();
});


// Переход вперёд

document.getElementById("forwardButton").addEventListener("click", function() {

    history.forward();
});


// Обновление страницы

document.getElementById("reloadButton").addEventListener("click", function() {

    location.reload();
});


// =====================================
// 18. Обработчики кнопок
// =====================================

document.getElementById("startButton").addEventListener("click", startWork);

document.getElementById("clearButton").addEventListener("click", clearJournal);

document.getElementById("addStudent").addEventListener("click", addStudent);

document.getElementById("cancelNotification").addEventListener(
    "click",
    cancelNotification
);

document.getElementById("stopTimer").addEventListener(
    "click",
    stopSessionTimer
);

document.getElementById("continueTimer").addEventListener(
    "click",
    continueSessionTimer
);

document.getElementById("startCountdown").addEventListener(
    "click",
    startCountdown
);

document.getElementById("stopCountdown").addEventListener(
    "click",
    stopCountdown
);


// =====================================
// 19. Запуск программы
// =====================================

renderStudents();

showWindowInfo();

showLocationInfo();

showDeviceInfo();

showHistoryInfo();

updateSessionTime();

updateCountdown();

// Запускаем отсчёт времени работы автоматически

startSessionTimer();