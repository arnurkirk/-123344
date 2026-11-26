
let studentName = "Александр Иванов";
let age = 17;
let group = "IT-2-125";
let averageGrade = 4.2;
let isStudent = true;
let scholarship;
let graduationDate = null;

// Проверка типов данных
console.log("Первоначальные типы:");

console.log(typeof studentName);
console.log(typeof age);
console.log(typeof group);
console.log(typeof averageGrade);
console.log(typeof isStudent);
console.log(typeof scholarship);
console.log(typeof graduationDate);

// Вывод информации на страницу
function showInfo() {
    document.getElementById("studentInfo").innerHTML =
        "<p>Имя: " + studentName + "</p>" +
        "<p>Возраст: " + age + "</p>" +
        "<p>Группа: " + group + "</p>" +
        "<p>Средний балл: " + averageGrade + "</p>" +
        "<p>Статус обучения: " + isStudent + "</p>" +
        "<p>Стипендия: " + scholarship + "</p>" +
        "<p>Дата выпуска: " + graduationDate + "</p>";
}

showInfo();

// Изменение значений
age = 18;
averageGrade = 4.7;
scholarship = 25000;
graduationDate = "Июнь 2027";
isStudent = false;

// Повторная проверка типов
console.log("Типы после изменений:");

console.log(typeof age);
console.log(typeof averageGrade);
console.log(typeof scholarship);
console.log(typeof graduationDate);
console.log(typeof isStudent);

// Обновление информации
showInfo();

// Дополнительные переменные
let firstValue = 20;
let secondValue = "20";
let thirdValue = true;
let fourthValue = false;

// Проверка типов
console.log(typeof firstValue);
console.log(typeof secondValue);
console.log(typeof thirdValue);
console.log(typeof fourthValue);

// Операции сложения
console.log(firstValue + secondValue);
console.log(firstValue + thirdValue);
console.log(firstValue + fourthValue);
