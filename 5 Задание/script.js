
// =====================================
// 1. Исходные данные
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


// =====================================
// 2. Обычная функция — Function Declaration
// =====================================

function showStudents() {
    let result = "";

    for (let i = 0; i < students.length; i++) {
        result += (i + 1) + ". " + students[i] +
            " — " + grades[i] + " баллов<br>";
    }

    document.getElementById("studentList").innerHTML = result;
}

// Проверка повторного вызова функции
showStudents();
showStudents();


// =====================================
// 3. Функция определения уровня успеваемости
// =====================================

function getPerformanceLevel(grade) {
    if (grade >= 90 && grade <= 100) {
        return "Отлично";
    } else if (grade >= 75 && grade < 90) {
        return "Хорошо";
    } else if (grade >= 50 && grade < 75) {
        return "Удовлетворительно";
    } else if (grade >= 0 && grade < 50) {
        return "Неудовлетворительно";
    } else {
        return "Некорректная оценка";
    }
}

// Проверка разных оценок
console.log(getPerformanceLevel(95));
console.log(getPerformanceLevel(80));
console.log(getPerformanceLevel(65));
console.log(getPerformanceLevel(40));

// Дополнительная проверка границ
console.log(getPerformanceLevel(0));
console.log(getPerformanceLevel(50));
console.log(getPerformanceLevel(75));
console.log(getPerformanceLevel(90));
console.log(getPerformanceLevel(100));


// =====================================
// 4. Функция расчёта среднего балла — return
// =====================================

function calculateAverage(grades) {
    if (grades.length === 0) {
        return 0;
    }

    let sum = 0;

    for (let i = 0; i < grades.length; i++) {
        sum += grades[i];
    }

    return sum / grades.length;
}

// Вывод среднего балла
function showAverage() {
    let average = calculateAverage(grades);

    document.getElementById("statistics").innerHTML =
        "Средний балл группы: " + average.toFixed(1);
}

console.log("Средний балл:", calculateAverage(grades));
console.log("Пустой массив:", calculateAverage([]));


// =====================================
// 5. Функциональное выражение — Function Expression
// =====================================

const findStudent = function(name) {
    for (let i = 0; i < students.length; i++) {
        if (students[i] === name) {
            return i;
        }
    }

    return -1;
};

// Обработчик поиска студента
function searchStudent() {
    let name = document.getElementById("searchInput").value;
    let index = findStudent(name);

    if (index !== -1) {
        document.getElementById("searchResult").innerHTML =
            "Студент: " + students[index] +
            "<br>Номер: " + (index + 1) +
            "<br>Оценка: " + grades[index];
    } else {
        document.getElementById("searchResult").innerHTML =
            "Студент не найден";
    }
}

// Проверка поиска
console.log("Поиск Алины:", findStudent("Алина"));
console.log("Поиск неизвестного студента:", findStudent("Иван"));


// =====================================
// 6. Стрелочная функция — Arrow Function
// =====================================

const updateGrade = (index, newGrade) => {
    if (index < 0 || index >= students.length) {
        return false;
    }

    if (typeof newGrade !== "number" ||
        !Number.isFinite(newGrade) ||
        newGrade < 0 || newGrade > 100) {
        return false;
    }

    grades[index] = newGrade;

    return true;
};

// Обработчик изменения оценки
function changeStudentGrade() {
    let number = Number(
        document.getElementById("studentNumber").value
    );

    let newGrade = Number(
        document.getElementById("gradeInput").value
    );

    if (
        document.getElementById("studentNumber").value.trim() === "" ||
        document.getElementById("gradeInput").value.trim() === ""
    ) {
        alert("Заполните оба поля!");
        return;
    }

    // Перевод номера студента в индекс массива
    let index = number - 1;

    if (updateGrade(index, newGrade)) {
        alert("Оценка успешно изменена!");

        showStudents();
        showAverage();
    } else {
        alert("Ошибка! Проверьте номер студента и оценку.");
    }
}

// Проверка изменения оценки
console.log("Изменение оценки:", updateGrade(0, 90));
console.log("Некорректная оценка:", updateGrade(0, 150));
console.log("Несуществующий студент:", updateGrade(10, 80));


// =====================================
// 7. Функция обратного вызова — Callback
// =====================================

function processGrades(grades, action) {
    for (let i = 0; i < grades.length; i++) {
        action(grades[i]);
    }
}

// Функция вывода оценки
function showGrade(grade) {
    console.log("Оценка студента:", grade);
}

// Функция проверки оценки
function checkGrade(grade) {
    if (grade >= 50) {
        console.log(grade + " — Сдал");
    } else {
        console.log(grade + " — Не сдал");
    }
}

// Вызов с разными callback-функциями
processGrades(grades, showGrade);
processGrades(grades, checkGrade);


// =====================================
// 8. Функция формирования рекомендаций
// =====================================

function getRecommendation(grade) {
    let level = getPerformanceLevel(grade);

    switch (level) {
        case "Отлично":
            return "Продолжайте обучение в том же темпе";

        case "Хорошо":
            return "Попробуйте улучшить результаты";

        case "Удовлетворительно":
            return "Повторите сложные темы";

        case "Неудовлетворительно":
            return "Необходимо повторить материал и пересдать задания";

        default:
            return "Некорректная оценка";
    }
}

// Вывод рекомендаций для всех студентов
function showRecommendations() {
    let result = "";

    for (let i = 0; i < students.length; i++) {
        result += "<p><b>" + students[i] + "</b><br>";
        result += "Оценка: " + grades[i] + "<br>";
        result += "Уровень: " + getPerformanceLevel(grades[i]) + "<br>";
        result += "Рекомендация: " +
            getRecommendation(grades[i]) + "</p>";
    }

    document.getElementById("recommendation").innerHTML = result;
}


// =====================================
// 9. Подключение кнопок через addEventListener
// =====================================

document.getElementById("showButton")
    .addEventListener("click", showStudents);

document.getElementById("averageButton")
    .addEventListener("click", showAverage);

document.getElementById("searchButton")
    .addEventListener("click", searchStudent);

document.getElementById("updateButton")
    .addEventListener("click", changeStudentGrade);

document.getElementById("recommendationButton")
    .addEventListener("click", showRecommendations);
