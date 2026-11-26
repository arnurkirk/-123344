
// =====================================
// 1. Создание переменных студента
// =====================================

let studentName = "Александр Иванов";

let grade1 = 85;
let grade2 = 70;
let grade3 = 90;

let totalTasks = 10;
let completedTasks = 8;
let passingScore = 70;


// =====================================
// 2. Арифметические операторы
// =====================================

function calculateGrades() {

    // Сумма трёх оценок
    let totalGrade = grade1 + grade2 + grade3;

    // Средний балл
    let averageGrade = totalGrade / 3;

    // Количество невыполненных заданий
    let remainingTasks = totalTasks - completedTasks;

    // Процент выполненных заданий
    let completionPercent = (completedTasks * 100) / totalTasks;

    // Остаток от деления суммы оценок на 3
    let gradeRemainder = totalGrade % 3;

    console.log("Арифметические операторы:");
    console.log("Сумма оценок:", totalGrade);
    console.log("Средний балл:", averageGrade);
    console.log("Невыполненные задания:", remainingTasks);
    console.log("Процент выполнения:", completionPercent);
    console.log("Остаток от деления:", gradeRemainder);

    return {
        totalGrade,
        averageGrade,
        remainingTasks,
        completionPercent,
        gradeRemainder
    };
}


// =====================================
// 3. Операторы присваивания
// =====================================

function updateGrades() {

    // Студент выполнил ещё одно задание
    completedTasks += 1;

    // Дополнительные баллы
    let bonusPoints = 10;

    // Увеличиваем третью оценку
    grade3 += bonusPoints;

    // Штрафные баллы
    let penaltyPoints = 5;

    // Уменьшаем вторую оценку
    grade2 -= penaltyPoints;

    console.log("Операторы присваивания:");
    console.log("Выполнено заданий:", completedTasks);
    console.log("Оценка 3 после бонуса:", grade3);
    console.log("Оценка 2 после штрафа:", grade2);

    // Проверка умножения и деления
    let testNumber = 20;

    console.log("Начальное число:", testNumber);

    testNumber *= 2;

    console.log("После умножения:", testNumber);

    testNumber /= 2;

    console.log("После деления:", testNumber);
}


// =====================================
// 4. Повторный расчёт результатов
// =====================================

function recalculateGrades() {

    let totalGrade = grade1 + grade2 + grade3;

    let averageGrade = totalGrade / 3;

    let remainingTasks = totalTasks - completedTasks;

    let completionPercent = (completedTasks * 100) / totalTasks;

    console.log("Обновлённые результаты:");
    console.log("Сумма оценок:", totalGrade);
    console.log("Средний балл:", averageGrade);
    console.log("Невыполненные задания:", remainingTasks);
    console.log("Процент выполнения:", completionPercent);

    return {
        totalGrade,
        averageGrade,
        remainingTasks,
        completionPercent
    };
}


// =====================================
// 5. Операторы сравнения
// =====================================

function checkComparisons(data) {

    // Средний балл не меньше проходного
    let isPassed = data.averageGrade >= passingScore;

    // Средний балл больше 85
    let isExcellent = data.averageGrade > 85;

    // Есть невыполненные задания
    let hasRemainingTasks = data.remainingTasks > 0;

    // Все задания выполнены
    let allTasksCompleted = completedTasks === totalTasks;

    // Средний балл меньше 100
    let isBelowMaximum = data.averageGrade < 100;

    // Средний балл не равен 0
    let isNotMinimum = data.averageGrade !== 0;

    console.log("Операторы сравнения:");
    console.log("Успешная сдача:", isPassed);
    console.log("Отличный результат:", isExcellent);
    console.log("Есть невыполненные задания:", hasRemainingTasks);
    console.log("Все задания выполнены:", allTasksCompleted);
    console.log("Средний балл меньше 100:", isBelowMaximum);
    console.log("Средний балл не равен 0:", isNotMinimum);

    return {
        isPassed,
        isExcellent,
        hasRemainingTasks,
        allTasksCompleted,
        isBelowMaximum,
        isNotMinimum
    };
}


// =====================================
// 6. Логические операторы
// =====================================

function checkLogic(data, comparisons) {

    // Средний балл не ниже 70 И выполнено не менее 8 заданий
    let canPass = data.averageGrade >= 70 && completedTasks >= 8;

    // Средний балл ниже 70 ИЛИ выполнено меньше 5 заданий
    let needsHelp = data.averageGrade < 70 || completedTasks < 5;

    // Проверка незавершённых заданий через оператор НЕ
    let hasIncompleteWork = !comparisons.allTasksCompleted;

    // Средний балл не ниже 85 И выполнены все задания
    let getsBonus = data.averageGrade >= 85 && comparisons.allTasksCompleted;

    console.log("Логические операторы:");
    console.log("Может успешно завершить обучение:", canPass);
    console.log("Нужна дополнительная помощь:", needsHelp);
    console.log("Есть незавершённые задания:", hasIncompleteWork);
    console.log("Получает бонус:", getsBonus);

    return {
        canPass,
        needsHelp,
        hasIncompleteWork,
        getsBonus
    };
}


// =====================================
// 7. Формирование результатов
// =====================================

function renderResults(data, comparisons, logic) {

    let result = "";

    result += `
        <div class="student-card">

            <h2>Информация о студенте</h2>

            <p><b>Имя:</b> ${studentName}</p>

            <p><b>Оценка за первое задание:</b> ${grade1}</p>

            <p><b>Оценка за второе задание:</b> ${grade2}</p>

            <p><b>Оценка за третье задание:</b> ${grade3}</p>

            <p><b>Общее количество заданий:</b> ${totalTasks}</p>

            <p><b>Выполнено заданий:</b> ${completedTasks}</p>

            <p><b>Проходной балл:</b> ${passingScore}</p>

        </div>

        <div class="student-card">

            <h2>Арифметические вычисления</h2>

            <p><b>Сумма оценок:</b> ${data.totalGrade}</p>

            <p><b>Средний балл:</b> ${data.averageGrade.toFixed(2)}</p>

            <p><b>Невыполненные задания:</b> ${data.remainingTasks}</p>

            <p><b>Процент выполнения:</b> ${data.completionPercent}%</p>

            <p><b>Остаток от деления:</b> ${data.gradeRemainder}</p>

        </div>

        <div class="student-card">

            <h2>Операторы сравнения</h2>

            <p>Успешная сдача: ${comparisons.isPassed}</p>

            <p>Отличный результат: ${comparisons.isExcellent}</p>

            <p>Есть невыполненные задания: ${comparisons.hasRemainingTasks}</p>

            <p>Все задания выполнены: ${comparisons.allTasksCompleted}</p>

            <p>Средний балл меньше 100: ${comparisons.isBelowMaximum}</p>

            <p>Средний балл не равен 0: ${comparisons.isNotMinimum}</p>

        </div>

        <div class="student-card">

            <h2>Логические операторы</h2>

            <p>Может успешно завершить обучение: ${logic.canPass}</p>

            <p>Нужна дополнительная помощь: ${logic.needsHelp}</p>

            <p>Есть незавершённые задания: ${logic.hasIncompleteWork}</p>

            <p>Получает бонус: ${logic.getsBonus}</p>

        </div>
    `;

    document.getElementById("result").innerHTML = result;
}


// =====================================
// 8. Запуск программы
// =====================================

// Первоначальный расчёт
let initialResults = calculateGrades();

// Изменение оценок и количества заданий
updateGrades();

// Повторный расчёт после изменений
let updatedResults = recalculateGrades();

// Проверка операторов сравнения
let comparisonResults = checkComparisons(updatedResults);

// Проверка логических операторов
let logicResults = checkLogic(updatedResults, comparisonResults);

// Вывод всей информации на страницу
renderResults(
    updatedResults,
    comparisonResults,
    logicResults
);

console.log("Программа успешно запущена!");
