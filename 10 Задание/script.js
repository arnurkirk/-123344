// =====================================
// 1. Массив студентов
// =====================================

let students = [
    { name: "Александр", grade: 85 },
    { name: "Мария", grade: 92 },
    { name: "Данияр", grade: 45 },
    { name: "Алина", grade: 76 },
    { name: "Руслан", grade: 60 },
    { name: "София", grade: 98 },
    { name: "Тимур", grade: 35 },
    { name: "Диана", grade: 81 }
];


// =====================================
// 2. Массив учебных заданий
// =====================================

let tasks = [
    "Создать HTML-форму",
    "Оформить карточку с помощью CSS",
    "Написать функцию JavaScript",
    "Создать массив объектов",
    "Реализовать поиск по списку",
    "Добавить обработчик события"
];


// =====================================
// 3. Массив заданий со сроками
// =====================================

let assignments = [
    { title: "HTML-форма", deadline: "2026-11-10" },
    { title: "CSS-карточка", deadline: "2026-11-20" },
    { title: "JavaScript-функции", deadline: "2026-11-25" },
    { title: "Работа с массивами", deadline: "2026-12-01" }
];


// =====================================
// 4. Получение HTML-элементов
// =====================================

const studentList = document.getElementById("studentList");
const statistics = document.getElementById("statistics");
const taskGenerator = document.getElementById("taskGenerator");
const deadlines = document.getElementById("deadlines");
const report = document.getElementById("report");

const deadlineInput = document.getElementById("deadlineInput");
const currentDate = document.getElementById("currentDate");
const assignmentList = document.getElementById("assignmentList");
const randomNumber = document.getElementById("randomNumber");


// =====================================
// 5. Отображение студентов
// =====================================

function renderStudents() {
    studentList.innerHTML = "";

    students.forEach(student => {
        let card = document.createElement("div");

        card.className = "student-card";

        let name = document.createElement("p");
        name.textContent = `Студент: ${student.name}`;

        let grade = document.createElement("p");
        grade.textContent = `Оценка: ${student.grade}`;

        card.append(name, grade);

        studentList.appendChild(card);
    });
}


// =====================================
// 6. Расчёт среднего балла
// Math.round(), Math.floor(), Math.ceil()
// =====================================

function calculateAverage() {
    if (students.length === 0) {
        return {
            exact: 0,
            round: 0,
            floor: 0,
            ceil: 0
        };
    }

    // Вычисляем сумму оценок
    let total = students.reduce((sum, student) => {
        return sum + student.grade;
    }, 0);

    // Вычисляем среднее значение
    let average = total / students.length;

    return {
        exact: average,
        round: Math.round(average),
        floor: Math.floor(average),
        ceil: Math.ceil(average)
    };
}


// =====================================
// 7. Максимальная и минимальная оценки
// Math.max() и Math.min()
// =====================================

function calculateMinMax() {
    if (students.length === 0) {
        return {
            max: null,
            min: null,
            bestStudents: [],
            worstStudents: []
        };
    }

    // Получаем массив оценок
    let grades = students.map(student => student.grade);

    // Находим максимальную и минимальную оценки
    let maxGrade = Math.max(...grades);
    let minGrade = Math.min(...grades);

    // Находим всех студентов с этими оценками
    let bestStudents = students.filter(student => {
        return student.grade === maxGrade;
    });

    let worstStudents = students.filter(student => {
        return student.grade === minGrade;
    });

    return {
        max: maxGrade,
        min: minGrade,
        bestStudents: bestStudents,
        worstStudents: worstStudents
    };
}


// =====================================
// 8. Расчёт процента успеваемости
// =====================================

function calculatePerformance() {
    if (students.length === 0) {
        return {
            passed: 0,
            failed: 0,
            passedPercent: 0,
            failedPercent: 0
        };
    }

    // Студенты с оценкой 50 и выше
    let passedStudents = students.filter(student => {
        return student.grade >= 50;
    });

    // Студенты с оценкой ниже 50
    let failedStudents = students.filter(student => {
        return student.grade < 50;
    });

    let passedPercent =
        (passedStudents.length / students.length) * 100;

    let failedPercent =
        (failedStudents.length / students.length) * 100;

    return {
        passed: passedStudents.length,
        failed: failedStudents.length,
        passedPercent: Number(passedPercent.toFixed(1)),
        failedPercent: Number(failedPercent.toFixed(1))
    };
}


// =====================================
// 9. Вывод статистики
// =====================================

function showStatistics() {
    let average = calculateAverage();
    let minMax = calculateMinMax();
    let performance = calculatePerformance();

    let bestNames = minMax.bestStudents
        .map(student => student.name)
        .join(", ");

    let worstNames = minMax.worstStudents
        .map(student => student.name)
        .join(", ");

    statistics.textContent = `
Количество студентов: ${students.length}

Средний балл: ${average.exact.toFixed(2)}
Округление Math.round(): ${average.round}
Округление Math.floor(): ${average.floor}
Округление Math.ceil(): ${average.ceil}

Максимальная оценка: ${minMax.max ?? "Нет данных"}
Студент(ы): ${bestNames || "Нет данных"}

Минимальная оценка: ${minMax.min ?? "Нет данных"}
Студент(ы): ${worstNames || "Нет данных"}

Успешно сдали: ${performance.passed}
Не сдали: ${performance.failed}

Процент успеваемости: ${performance.passedPercent}%
Процент неуспеваемости: ${performance.failedPercent}%
    `.trim();
}


// =====================================
// 10. Генерация случайного задания
// Math.random() и Math.floor()
// =====================================

function generateRandomTask() {
    if (tasks.length === 0) {
        taskGenerator.textContent = "Список заданий пуст.";
        return;
    }

    let randomIndex = Math.floor(Math.random() * tasks.length);

    let selectedTask = tasks[randomIndex];

    taskGenerator.textContent = `Ваше задание: ${selectedTask}`;

    // Генерация случайного числа от 1 до 100
    let number = Math.floor(Math.random() * 100) + 1;

    randomNumber.textContent = `Случайное число: ${number}`;
}


// =====================================
// 11. Получение текущей даты
// Объект Date
// =====================================

function getCurrentDate() {
    let today = new Date();

    let year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();

    let weekDays = [
        "Воскресенье",
        "Понедельник",
        "Вторник",
        "Среда",
        "Четверг",
        "Пятница",
        "Суббота"
    ];

    let hours = String(today.getHours()).padStart(2, "0");
    let minutes = String(today.getMinutes()).padStart(2, "0");

    return `
Текущая дата: ${formatDate(today)}
Год: ${year}
Месяц: ${month}
Число месяца: ${day}
День недели: ${weekDays[today.getDay()]}
Время: ${hours}:${minutes}
    `.trim();
}


// =====================================
// 12. Форматирование даты
// padStart()
// =====================================

function formatDate(date) {
    let day = String(date.getDate()).padStart(2, "0");
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let year = date.getFullYear();

    return `${day}.${month}.${year}`;
}


// =====================================
// 13. Получение даты без времени
// Date.UTC()
// =====================================

function getDateInUTC(date) {
    return Date.UTC(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );
}


// =====================================
// 14. Расчёт дней до срока
// =====================================

function daysUntilDeadline(deadline) {
    if (!deadline || !/^\d{4}-\d{2}-\d{2}$/.test(deadline)) {
        return null;
    }

    let parts = deadline.split("-").map(Number);

    let year = parts[0];
    let month = parts[1];
    let day = parts[2];

    // Создаём дату через UTC
    let deadlineUTC = Date.UTC(year, month - 1, day);

    // Проверяем корректность введённой даты
    let checkDate = new Date(deadlineUTC);

    if (
        checkDate.getUTCFullYear() !== year ||
        checkDate.getUTCMonth() !== month - 1 ||
        checkDate.getUTCDate() !== day
    ) {
        return null;
    }

    // Получаем текущую дату без времени
    let today = new Date();
    let todayUTC = getDateInUTC(today);

    // Разница в календарных днях
    let difference = deadlineUTC - todayUTC;

    return difference / 86400000;
}


// =====================================
// 15. Проверка выбранного срока
// =====================================

function checkSelectedDeadline() {
    let selectedDate = deadlineInput.value;

    if (selectedDate === "") {
        deadlines.textContent = "Сначала выберите дату сдачи.";
        return;
    }

    let days = daysUntilDeadline(selectedDate);

    if (days === null) {
        deadlines.textContent = "Указана некорректная дата.";
        return;
    }

    let parts = selectedDate.split("-").map(Number);

    // Создаём локальную дату для отображения
    let date = new Date(parts[0], parts[1] - 1, parts[2]);

    let message = "";

    if (days < 0) {
        message = `Срок прошёл ${Math.abs(days)} дн. назад.`;
    } else if (days === 0) {
        message = "Срок сдачи наступает сегодня.";
    } else {
        message = `До сдачи осталось ${days} дн.`;
    }

    deadlines.textContent = `
Дата сдачи: ${formatDate(date)}
${message}
    `.trim();
}


// =====================================
// 16. Определение статуса задания
// =====================================

function getAssignmentStatus(days) {
    if (days === null) {
        return {
            text: "Некорректная дата",
            className: "status-overdue"
        };
    }

    if (days < 0) {
        return {
            text: "Просрочено",
            className: "status-overdue"
        };
    }

    if (days === 0) {
        return {
            text: "Сдать сегодня",
            className: "status-today"
        };
    }

    if (days <= 3) {
        return {
            text: "Скоро срок",
            className: "status-soon"
        };
    }

    return {
        text: "Есть время",
        className: "status-normal"
    };
}


// =====================================
// 17. Проверка всех заданий
// =====================================

function checkAssignments() {
    assignmentList.innerHTML = "";

    if (assignments.length === 0) {
        assignmentList.textContent = "Заданий нет.";
        return;
    }

    assignments.forEach(assignment => {
        let days = daysUntilDeadline(assignment.deadline);
        let status = getAssignmentStatus(days);

        let parts = assignment.deadline.split("-").map(Number);

        let dateText = "Некорректная дата";

        if (days !== null) {
            let date = new Date(parts[0], parts[1] - 1, parts[2]);
            dateText = formatDate(date);
        }

        let card = document.createElement("div");
        card.className = "assignment-card";

        let title = document.createElement("h3");
        title.textContent = assignment.title;

        let date = document.createElement("p");
        date.textContent = `Дата сдачи: ${dateText}`;

        let remaining = document.createElement("p");

        if (days === null) {
            remaining.textContent = "Количество дней: невозможно определить";
        } else if (days < 0) {
            remaining.textContent = `Просрочка: ${Math.abs(days)} дн.`;
        } else {
            remaining.textContent = `Осталось дней: ${days}`;
        }

        let statusText = document.createElement("p");
        statusText.textContent = `Статус: ${status.text}`;
        statusText.className = status.className;

        card.append(title, date, remaining, statusText);
        assignmentList.appendChild(card);
    });
}


// =====================================
// 18. Подсчёт просроченных заданий
// =====================================

function getOverdueCount() {
    return assignments.filter(assignment => {
        let days = daysUntilDeadline(assignment.deadline);

        return days !== null && days < 0;
    }).length;
}


// =====================================
// 19. Поиск ближайшего срока
// =====================================

function getNearestDeadline() {
    let futureAssignments = assignments
        .map(assignment => {
            return {
                title: assignment.title,
                deadline: assignment.deadline,
                days: daysUntilDeadline(assignment.deadline)
            };
        })
        .filter(assignment => {
            return assignment.days !== null && assignment.days >= 0;
        });

    if (futureAssignments.length === 0) {
        return null;
    }

    // Сортируем по количеству оставшихся дней
    futureAssignments.sort((a, b) => a.days - b.days);

    return futureAssignments[0];
}


// =====================================
// 20. Формирование итогового отчёта
// =====================================

function generateReport() {
    // Используем готовые функции
    let average = calculateAverage();
    let minMax = calculateMinMax();
    let performance = calculatePerformance();

    let overdueCount = getOverdueCount();
    let nearest = getNearestDeadline();

    let today = new Date();

    let nearestText = "Нет предстоящих заданий";

    if (nearest !== null) {
        let parts = nearest.deadline.split("-").map(Number);

        let date = new Date(parts[0], parts[1] - 1, parts[2]);

        nearestText =
            `${nearest.title} — ${formatDate(date)} ` +
            `(через ${nearest.days} дн.)`;
    }

    report.textContent = `
АНАЛИТИЧЕСКИЙ ОТЧЁТ
Дата формирования: ${formatDate(today)}

УСПЕВАЕМОСТЬ

Количество студентов: ${students.length}
Средний балл: ${average.exact.toFixed(2)}
Округлённый средний балл: ${average.round}

Максимальная оценка: ${minMax.max ?? "Нет данных"}
Минимальная оценка: ${minMax.min ?? "Нет данных"}

Успешно сдали: ${performance.passedPercent}%
Не сдали: ${performance.failedPercent}%

КОНТРОЛЬ СРОКОВ

Всего заданий: ${assignments.length}
Просроченных заданий: ${overdueCount}
Ближайший срок: ${nearestText}
    `.trim();
}


// =====================================
// 21. Обработчики кнопок
// =====================================

document.getElementById("calculateButton")
    .addEventListener("click", showStatistics);

document.getElementById("generateButton")
    .addEventListener("click", generateRandomTask);

document.getElementById("generateAgainButton")
    .addEventListener("click", generateRandomTask);

document.getElementById("checkDateButton")
    .addEventListener("click", checkSelectedDeadline);

document.getElementById("checkAssignmentsButton")
    .addEventListener("click", checkAssignments);

document.getElementById("reportButton")
    .addEventListener("click", generateReport);


// =====================================
// 22. Первоначальный запуск
// =====================================

renderStudents();

currentDate.textContent = getCurrentDate();

showStatistics();

checkAssignments();