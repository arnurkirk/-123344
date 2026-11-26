// =====================================
// 1. Массив студентов
// =====================================

let students = [
    {
        name: "  александр иванов  ",
        group: "ис-31",
        email: "ALEX@COLLEGE.KZ"
    },
    {
        name: "МАРИЯ ПЕТРОВА",
        group: "ИС-31",
        email: "maria@college.kz"
    },
    {
        name: "  данияр ахметов",
        group: "ис-32",
        email: "DANIYAR@COLLEGE.KZ"
    },
    {
        name: "Алина Сергеева  ",
        group: "ИС-32",
        email: "alina@college.kz"
    }
];


// =====================================
// 2. Получение элементов HTML
// =====================================

const fullName = document.getElementById("fullName");
const groupInput = document.getElementById("groupInput");
const emailInput = document.getElementById("emailInput");
const searchInput = document.getElementById("searchInput");
const processButton = document.getElementById("processButton");
const result = document.getElementById("result");
const studentList = document.getElementById("studentList");
const bulkInput = document.getElementById("bulkInput");


// =====================================
// 3. Безопасный вывод текста
// =====================================

function showResult(message) {
    result.textContent = message;
}


// =====================================
// 4. Анализ строки — length
// =====================================

function analyzeText(text) {
    let message = "";

    message += `Исходная строка: "${text}"\n`;
    message += `Количество символов: ${text.length}\n`;

    if (text.length === 0) {
        message += "Строка пустая.\n";
        message += "Первый символ: отсутствует\n";
        message += "Последний символ: отсутствует";
    } else {
        message += `Первый символ: "${text[0]}"\n`;
        message += `Последний символ: "${text[text.length - 1]}"\n`;
        message += "Строка содержит символы.";
    }

    if (text.trim().length === 0) {
        message += "\nПосле удаления пробелов строка пустая.";
    }

    return message;
}


// =====================================
// 5. Очистка текста — trim(), split(), join()
// =====================================

function cleanText(text) {
    // Удаляем пробелы по краям
    let cleaned = text.trim();

    // Убираем повторяющиеся пробелы между словами
    let words = cleaned.split(" ").filter(word => word !== "");

    return words.join(" ");
}


// =====================================
// 6. Форматирование ФИО
// toLowerCase(), toUpperCase(), slice()
// =====================================

function formatName(text) {
    let cleaned = cleanText(text);

    let words = cleaned.toLowerCase().split(" ");

    let formattedWords = words.map(word => {
        return word[0].toUpperCase() + word.slice(1);
    });

    return formattedWords.join(" ");
}


// =====================================
// 7. Поиск студентов
// includes() и indexOf()
// =====================================

function searchStudents(query) {
    let searchText = cleanText(query).toLowerCase();

    if (searchText === "") {
        renderStudents(students);
        return;
    }

    let foundStudents = students.filter(student => {
        let name = formatName(student.name).toLowerCase();
        let group = normalizeGroup(student.group).toLowerCase();
        let email = cleanText(student.email).toLowerCase();

        return (
            name.includes(searchText) ||
            group.includes(searchText) ||
            email.includes(searchText)
        );
    });

    foundStudents.forEach(student => {
        let name = formatName(student.name).toLowerCase();

        console.log(
            "Найден студент:",
            formatName(student.name),
            "Позиция совпадения:",
            name.indexOf(searchText)
        );
    });

    renderStudents(foundStudents);

    showResult(`Результаты поиска: ${foundStudents.length}`);
}


// =====================================
// 8. Проверка электронной почты
// endsWith()
// =====================================

function checkEmail(email) {
    let cleanedEmail = cleanText(email).toLowerCase();

    return cleanedEmail.endsWith("@college.kz");
}


// =====================================
// 9. Проверка учебной группы
// startsWith()
// =====================================

function checkGroup(group) {
    let formattedGroup = cleanText(group).toUpperCase();

    return formattedGroup.startsWith("ИС-") ||
           formattedGroup.startsWith("ИТ-");
}


// =====================================
// 10. Получение инициалов
// split() и slice()
// =====================================

function getInitials(fullName) {
    let words = formatName(fullName).split(" ");

    if (words.length < 2) {
        return "Недостаточно данных";
    }

    let firstInitial = words[0].slice(0, 1);
    let lastInitial = words[words.length - 1].slice(0, 1);

    return `${firstInitial}.${lastInitial}.`;
}


// =====================================
// 11. Получение логина из почты
// indexOf() и slice()
// =====================================

function getEmailLogin(email) {
    let cleanedEmail = cleanText(email);
    let position = cleanedEmail.indexOf("@");

    if (position === -1) {
        return "Некорректный адрес";
    }

    return cleanedEmail.slice(0, position);
}


// =====================================
// 12. Нормализация учебной группы
// replace() и replaceAll()
// =====================================

function normalizeGroup(group) {
    let formattedGroup = cleanText(group).toUpperCase();

    // Заменяем первое совпадение
    return formattedGroup.replace("ИС-", "ИТ-");
}


// Дополнительная демонстрация replaceAll()

let groupText = "ИС-31, ИС-32, ИС-33";

console.log("replace():", groupText.replace("ИС-", "ИТ-"));

console.log("replaceAll():", groupText.replaceAll("ИС-", "ИТ-"));


// =====================================
// 13. Массовый ввод имён
// split() и join()
// =====================================

function processBulkNames() {
    let text = bulkInput.value;

    let names = text.split(",");

    let formattedNames = names
        .map(name => formatName(name))
        .filter(name => name !== "");

    let output = formattedNames.join(" | ");

    showResult(
        `Обработанные имена:\n${output}\n\nКоличество имён: ${formattedNames.length}`
    );
}


// =====================================
// 14. Формирование карточки студента
// Шаблонные строки
// =====================================

function generateStudentCard(student) {
    let name = formatName(student.name);
    let group = normalizeGroup(student.group);
    let email = cleanText(student.email).toLowerCase();

    let initials = getInitials(name);
    let login = getEmailLogin(email);

    return `
Студент: ${name}
Инициалы: ${initials}
Группа: ${group}
Электронная почта: ${email}
Логин: ${login}
Почта колледжа: ${checkEmail(email) ? "Корректная" : "Некорректная"}
Формат группы: ${checkGroup(group) ? "Корректный" : "Некорректный"}
    `.trim();
}


// =====================================
// 15. Отображение студентов на странице
// =====================================

function renderStudents(list) {
    studentList.innerHTML = "";

    if (list.length === 0) {
        studentList.textContent = "Студенты не найдены.";
        return;
    }

    list.forEach(student => {
        let card = document.createElement("div");
        card.className = "student-card";

        let title = document.createElement("h3");
        title.textContent = formatName(student.name);

        let group = document.createElement("p");
        group.textContent = `Группа: ${normalizeGroup(student.group)}`;

        let email = document.createElement("p");
        email.textContent = `Почта: ${cleanText(student.email).toLowerCase()}`;

        let initials = document.createElement("p");
        initials.textContent = `Инициалы: ${getInitials(student.name)}`;

        let copyButton = document.createElement("button");
        copyButton.textContent = "Скопировать карточку";

        copyButton.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(
                    generateStudentCard(student)
                );

                showResult("Карточка скопирована!");
            } catch (error) {
                showResult("Не удалось скопировать карточку. Проверьте разрешение браузера.");
            }
        });

        card.append(title, group, email, initials, copyButton);

        studentList.appendChild(card);
    });
}


// =====================================
// 16. Обработка введённых данных
// =====================================

function processStudent() {
    let name = fullName.value;
    let group = groupInput.value;
    let email = emailInput.value;

    // Проверяем, что поля не пустые
    if (
        cleanText(name) === "" ||
        cleanText(group) === "" ||
        cleanText(email) === ""
    ) {
        showResult("Заполните все поля.");
        return;
    }

    // Обрабатываем данные
    let formattedName = formatName(name);
    let formattedGroup = normalizeGroup(group);
    let formattedEmail = cleanText(email).toLowerCase();

    // Проверяем формат группы и почты
    if (!checkGroup(group)) {
        showResult("Ошибка: группа должна начинаться с ИС- или ИТ-.");
        return;
    }

    if (!checkEmail(email) || !formattedEmail.includes("@")) {
        showResult("Ошибка: почта должна заканчиваться на @college.kz.");
        return;
    }

    // Добавляем студента в массив
    let newStudent = {
        name: formattedName,
        group: formattedGroup,
        email: formattedEmail
    };

    students.push(newStudent);

    showResult(
        `Студент добавлен!\n\n${generateStudentCard(newStudent)}`
    );

    renderStudents(students);

    // Очищаем поля
    fullName.value = "";
    groupInput.value = "";
    emailInput.value = "";
}


// =====================================
// 17. Обработчики событий
// =====================================

// Обработка введённых данных
processButton.addEventListener("click", processStudent);

// Поиск при вводе текста
searchInput.addEventListener("input", () => {
    searchStudents(searchInput.value);
});

// Массовый ввод
document.getElementById("bulkButton").addEventListener("click", processBulkNames);


// =====================================
// 18. Проверка функций в консоли
// =====================================

console.log("Анализ строки:");
console.log(analyzeText("JavaScript"));

console.log("Проверка пустой строки:");
console.log(analyzeText(""));

console.log("Проверка строки из пробелов:");
console.log(analyzeText("     "));

console.log("Очистка текста:");
console.log(cleanText("   Александр   Иванов   "));

console.log("Форматирование имени:");
console.log(formatName("аЛеКсАнДр иВаНоВ"));

console.log("Проверка почты:");
console.log(checkEmail("student@college.kz"));

console.log("Проверка группы:");
console.log(checkGroup("ис-31"));

console.log("Инициалы:");
console.log(getInitials("Александр Иванов"));

console.log("Логин почты:");
console.log(getEmailLogin("alex@college.kz"));


// =====================================
// 19. Первоначальное отображение
// =====================================

renderStudents(students);