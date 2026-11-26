
// =====================================
// 1. Получение данных из HTML
// =====================================

function getStudentData() {

    let studentName = document.getElementById("studentName").value.trim();

    let grade1Text = document.getElementById("grade1").value.trim();
    let grade2Text = document.getElementById("grade2").value.trim();
    let grade3Text = document.getElementById("grade3").value.trim();
    let tasksText = document.getElementById("completedTasks").value.trim();

    // Преобразование строк в числа
    let grade1 = Number(grade1Text);
    let grade2 = Number(grade2Text);
    let grade3 = Number(grade3Text);
    let completedTasks = Number(tasksText);

    return {
        studentName,
        grade1,
        grade2,
        grade3,
        completedTasks,
        grade1Text,
        grade2Text,
        grade3Text,
        tasksText
    };
}


// =====================================
// 2. Проверка правильности данных
// =====================================

function validateData(data) {

    // Проверка пустого имени
    if (data.studentName === "") {
        return "Введите имя студента!";
    }

    // Проверка пустых полей
    if (
        data.grade1Text === "" ||
        data.grade2Text === "" ||
        data.grade3Text === "" ||
        data.tasksText === ""
    ) {
        return "Заполните все поля!";
    }

    // Проверка числовых значений
    if (
        Number.isNaN(data.grade1) ||
        Number.isNaN(data.grade2) ||
        Number.isNaN(data.grade3) ||
        Number.isNaN(data.completedTasks)
    ) {
        return "Введите правильные числовые значения!";
    }

    // Проверка диапазона оценок
    if (
        data.grade1 < 0 || data.grade1 > 100 ||
        data.grade2 < 0 || data.grade2 > 100 ||
        data.grade3 < 0 || data.grade3 > 100
    ) {
        return "Оценки должны находиться от 0 до 100!";
    }

    // Проверка количества заданий
    if (
        data.completedTasks < 0 ||
        data.completedTasks > 10 ||
        !Number.isInteger(data.completedTasks)
    ) {
        return "Количество заданий должно быть целым числом от 0 до 10!";
    }

    return "";
}


// =====================================
// 3. Расчёт среднего балла
// =====================================

function calculateAverage(data) {

    let totalGrade = data.grade1 + data.grade2 + data.grade3;

    let averageGrade = totalGrade / 3;

    console.log("Сумма оценок:", totalGrade);
    console.log("Средний балл:", averageGrade);

    return {
        totalGrade,
        averageGrade
    };
}


// =====================================
// 4. Определение уровня успеваемости
// =====================================

function determinePerformance(averageGrade) {

    let performanceLevel;

    if (averageGrade >= 90) {

        performanceLevel = "Отлично";

    } else if (averageGrade >= 75) {

        performanceLevel = "Хорошо";

    } else if (averageGrade >= 50) {

        performanceLevel = "Удовлетворительно";

    } else {

        performanceLevel = "Неудовлетворительно";
    }

    console.log("Уровень успеваемости:", performanceLevel);

    return performanceLevel;
}


// =====================================
// 5. Проверка права на стипендию
// =====================================

function checkScholarship(averageGrade, completedTasks) {

    let scholarshipStatus;

    // Первое условие: проверка среднего балла
    if (averageGrade >= 75) {

        // Второе условие: проверка выполненных заданий
        if (completedTasks === 10) {

            scholarshipStatus = "Студент может получить стипендию";

        } else {

            scholarshipStatus = "Средний балл достаточный, но необходимо завершить оставшиеся задания";
        }

    } else {

        scholarshipStatus = "Стипендия не назначается: недостаточный средний балл";
    }

    console.log("Стипендия:", scholarshipStatus);

    return scholarshipStatus;
}


// =====================================
// 6. Формирование рекомендаций через switch
// =====================================

function getRecommendation(performanceLevel) {

    let recommendation;

    switch (performanceLevel) {

        case "Отлично":

            recommendation = "Продолжайте обучение в том же темпе";
            break;

        case "Хорошо":

            recommendation = "Попробуйте улучшить результаты до отличного уровня";
            break;

        case "Удовлетворительно":

            recommendation = "Рекомендуется повторить сложные темы";
            break;

        case "Неудовлетворительно":

            recommendation = "Необходимо повторить материал и пересдать задания";
            break;

        default:

            recommendation = "Уровень не определён";
    }

    console.log("Рекомендация:", recommendation);

    return recommendation;
}


// =====================================
// 7. Проверка академической задолженности
// =====================================

function checkDebt(completedTasks) {

    // Тернарный оператор
    let debtStatus = completedTasks === 10
        ? "Задолженностей нет"
        : "Есть невыполненные задания";

    console.log("Академическая задолженность:", debtStatus);

    return debtStatus;
}


// =====================================
// 8. Вывод результатов на страницу
// =====================================

function renderResults(data, calculations, performance, scholarship, recommendation, debt) {

    let result = "";

    result += `

        <div class="student-card">

            <h2>Информация о студенте</h2>

            <p><b>Имя:</b> ${data.studentName}</p>

            <p><b>Первая оценка:</b> ${data.grade1}</p>

            <p><b>Вторая оценка:</b> ${data.grade2}</p>

            <p><b>Третья оценка:</b> ${data.grade3}</p>

            <p><b>Выполнено заданий:</b> ${data.completedTasks} из 10</p>

        </div>

        <div class="student-card">

            <h2>Результаты успеваемости</h2>

            <p><b>Сумма оценок:</b> ${calculations.totalGrade}</p>

            <p><b>Средний балл:</b> ${calculations.averageGrade.toFixed(2)}</p>

            <p><b>Уровень успеваемости:</b> ${performance}</p>

        </div>

        <div class="student-card">

            <h2>Проверка стипендии</h2>

            <p>${scholarship}</p>

        </div>

        <div class="student-card">

            <h2>Академическая задолженность</h2>

            <p>${debt}</p>

        </div>

        <div class="student-card">

            <h2>Рекомендации</h2>

            <p>${recommendation}</p>

        </div>

    `;

    document.getElementById("result").innerHTML = result;
}


// =====================================
// 9. Основная функция проверки
// =====================================

function checkStudentPerformance() {

    // Получаем данные студента
    let data = getStudentData();

    // Проверяем правильность введённых данных
    let error = validateData(data);

    // Если обнаружена ошибка, останавливаем программу
    if (error !== "") {

        document.getElementById("result").innerHTML =
            "<div class='student-card error'>" + error + "</div>";

        console.log("Ошибка:", error);

        return;
    }

    // Рассчитываем средний балл
    let calculations = calculateAverage(data);

    // Определяем уровень успеваемости
    let performance = determinePerformance(calculations.averageGrade);

    // Проверяем право на стипендию
    let scholarship = checkScholarship(
        calculations.averageGrade,
        data.completedTasks
    );

    // Формируем рекомендации
    let recommendation = getRecommendation(performance);

    // Проверяем академическую задолженность
    let debt = checkDebt(data.completedTasks);

    // Выводим все результаты
    renderResults(
        data,
        calculations,
        performance,
        scholarship,
        recommendation,
        debt
    );

    console.log("Проверка успеваемости завершена!");
}


// =====================================
// 10. Обработка нажатия кнопки
// =====================================

document.getElementById("checkButton").addEventListener("click", function() {

    checkStudentPerformance();

});


// =====================================
// 11. Запуск программы
// =====================================

console.log("Система оценки успеваемости запущена!");
