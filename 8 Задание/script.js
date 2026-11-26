
// =====================================
// 1. Создание первого объекта
// =====================================

let student = {
    name: "Александр",
    age: 18,
    group: "ИС-31",
    grade: 85,
    isActive: true,

    showInfo() {
        console.log(
            "Имя: " + this.name +
            ", оценка: " + this.grade
        );
    },

    isPassed() {
        return this.grade >= 50;
    }
};

// Вывод объекта
console.log("Первый объект:", student);

// Получение свойств
console.log("Имя:", student.name);
console.log("Оценка:", student["grade"]);

// Изменение возраста
student.age = 19;

// Добавление нового свойства
student.email = "alexander@example.com";

// Удаление свойства
delete student.isActive;

// Вывод обновлённого объекта
console.log("Обновлённый объект:", student);

// Проверка методов
student.showInfo();
console.log("Сдал:", student.isPassed());

// Изменение оценки
student.grade = 40;

student.showInfo();
console.log("Сдал после изменения:", student.isPassed());


// =====================================
// 2. Создание родительского класса Person
// =====================================

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    showBasicInfo() {
        return this.name + ", " + this.age + " лет";
    }
}


// =====================================
// 3. Создание класса Student
// =====================================

class Student extends Person {
    constructor(name, age, group, grade) {
        super(name, age);

        this.group = group;
        this.grade = grade;
    }

    // Информация о студенте
    showInfo() {
        return this.name +
            " | Группа: " + this.group +
            " | Оценка: " + this.grade;
    }

    // Проверка успешности сдачи
    isPassed() {
        return this.grade >= 50;
    }

    // Определение уровня успеваемости
    getPerformanceLevel() {
        if (this.grade >= 90 && this.grade <= 100) {
            return "Отлично";
        } else if (this.grade >= 75) {
            return "Хорошо";
        } else if (this.grade >= 50) {
            return "Удовлетворительно";
        } else {
            return "Неудовлетворительно";
        }
    }

    // Изменение оценки
    updateGrade(newGrade) {
        if (
            typeof newGrade === "number" &&
            Number.isFinite(newGrade) &&
            newGrade >= 0 &&
            newGrade <= 100
        ) {
            this.grade = newGrade;
            return true;
        }

        return false;
    }
}


// =====================================
// 4. Создание объектов студентов
// =====================================

let students = [
    new Student("Александр", 18, "ИС-31", 85),
    new Student("Мария", 19, "ИС-31", 92),
    new Student("Данияр", 18, "ИС-31", 45),
    new Student("Алина", 18, "ИС-31", 76),
    new Student("Руслан", 19, "ИС-31", 60),
    new Student("София", 18, "ИС-31", 98),
    new Student("Тимур", 18, "ИС-31", 35),
    new Student("Диана", 19, "ИС-31", 81)
];

// Вывод объектов в консоль
students.forEach(function(student) {
    console.log(student);
    console.log(student.showInfo());
});

// Проверка наследования
console.log(students[0].showBasicInfo());


// =====================================
// 5. Работа с массивом объектов
// =====================================

// Получение студентов с оценкой ниже 50
let failedStudents = students.filter(function(student) {
    return student.grade < 50;
});

console.log("Не сдали:", failedStudents);

// Поиск студента по имени
let foundStudent = students.find(function(student) {
    return student.name === "Алина";
});

console.log("Найденный студент:", foundStudent);

// Получение списка имён
let studentNames = students.map(function(student) {
    return student.name;
});

console.log("Имена студентов:", studentNames);


// =====================================
// 6. Создание класса Teacher
// =====================================

class Teacher extends Person {
    constructor(name, age, subject, experience) {
        super(name, age);

        this.subject = subject;
        this.experience = experience;
    }

    // Информация о преподавателе
    showInfo() {
        return this.name +
            " | Предмет: " + this.subject +
            " | Стаж: " + this.experience + " лет";
    }

    // Назначение оценки студенту
    assignGrade(student, grade) {
        let result = student.updateGrade(grade);

        if (result) {
            console.log(
                this.name + " изменил оценку студента " +
                student.name + " на " + grade
            );
            return true;
        } else {
            console.log("Не удалось изменить оценку");
            return false;
        }
    }
}


// =====================================
// 7. Создание объектов преподавателей
// =====================================

let teachers = [
    new Teacher("Анна", 30, "JavaScript", 5),
    new Teacher("Дмитрий", 35, "HTML и CSS", 8)
];

// Вывод преподавателей
teachers.forEach(function(teacher) {
    console.log(teacher.showInfo());
});

// Проверка назначения оценки
teachers[0].assignGrade(students[0], 95);
teachers[1].assignGrade(students[1], 150);

// Проверка наследования
console.log(teachers[0].showBasicInfo());


// =====================================
// 8. Создание класса Journal
// =====================================

class Journal {
    constructor() {
        this.students = [];
    }

    // Добавление студента
    addStudent(student) {
        if (!(student instanceof Student)) {
            return false;
        }

        this.students.push(student);
        return true;
    }

    // Удаление студента по имени
    removeStudent(name) {
        let index = this.students.findIndex(function(student) {
            return student.name.toLowerCase() === name.toLowerCase();
        });

        if (index === -1) {
            return false;
        }

        this.students.splice(index, 1);
        return true;
    }

    // Поиск студента
    findStudent(name) {
        return this.students.find(function(student) {
            return student.name.toLowerCase() === name.toLowerCase();
        }) || null;
    }

    // Расчёт среднего балла
    getAverageGrade() {
        if (this.students.length === 0) {
            return 0;
        }

        let sum = 0;

        this.students.forEach(function(student) {
            sum += student.grade;
        });

        return sum / this.students.length;
    }

    // Получение студентов с оценкой ниже 50
    getFailedStudents() {
        return this.students.filter(function(student) {
            return student.grade < 50;
        });
    }

    // Получение всех студентов
    getAllStudents() {
        return this.students;
    }
}


// =====================================
// 9. Создание и заполнение журнала
// =====================================

let journal = new Journal();

// Добавление ранее созданных студентов
students.forEach(function(student) {
    journal.addStudent(student);
});

console.log("Все студенты журнала:", journal.getAllStudents());

console.log(
    "Средний балл:",
    journal.getAverageGrade().toFixed(1)
);

console.log(
    "Студенты с задолженностью:",
    journal.getFailedStudents()
);

// Проверка поиска
console.log("Поиск Марии:", journal.findStudent("Мария"));

// Проверка пустого журнала
let emptyJournal = new Journal();

console.log(
    "Средний балл пустого журнала:",
    emptyJournal.getAverageGrade()
);


// =====================================
// 10. Функция уведомлений
// =====================================

function showNotification(message) {
    document.getElementById("notification").textContent = message;
}


// =====================================
// 11. Отображение студентов в таблице
// =====================================

function renderStudents() {
    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    journal.getAllStudents().forEach(function(student, index) {
        let row = document.createElement("tr");

        let status = student.isPassed() ? "Сдал" : "Не сдал";

        let cells = [
            index + 1,
            student.name,
            student.age,
            student.group,
            student.grade,
            student.getPerformanceLevel()
        ];

        cells.forEach(function(value) {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let actions = document.createElement("td");

        let editButton = document.createElement("button");
        editButton.textContent = "Изменить";
        editButton.className = "editButton";
        editButton.dataset.index = index;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Удалить";
        deleteButton.className = "deleteButton";
        deleteButton.dataset.index = index;

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        row.appendChild(actions);
        table.appendChild(row);
    });

    if (journal.getAllStudents().length === 0) {
        table.innerHTML =
            '<tr><td colspan="7">Студентов пока нет</td></tr>';
    }

    updateTeacherStudentList();
}


// =====================================
// 12. Обновление статистики
// =====================================

function updateStatistics() {
    let statistics = document.getElementById("statistics");

    let allStudents = journal.getAllStudents();

    let passed = allStudents.filter(function(student) {
        return student.isPassed();
    }).length;

    let failed = journal.getFailedStudents().length;

    statistics.innerHTML = `
        Всего студентов: ${allStudents.length}<br>
        Средний балл: ${journal.getAverageGrade().toFixed(1)}<br>
        Сдали: ${passed}<br>
        Не сдали: ${failed}
    `;
}


// =====================================
// 13. Вывод студентов с задолженностью
// =====================================

function showFailedStudents() {
    let block = document.getElementById("failedStudents");

    let failed = journal.getFailedStudents();

    if (failed.length === 0) {
        block.textContent = "Студентов с задолженностью нет";
        return;
    }

    block.innerHTML = "";

    failed.forEach(function(student) {
        let paragraph = document.createElement("p");
        paragraph.textContent = student.showInfo();
        block.appendChild(paragraph);
    });
}


// =====================================
// 14. Обновление списка студентов
//     в форме преподавателя
// =====================================

function updateTeacherStudentList() {
    let select = document.getElementById("teacherStudent");

    select.innerHTML = "";

    journal.getAllStudents().forEach(function(student, index) {
        let option = document.createElement("option");

        option.value = index;
        option.textContent = student.name;

        select.appendChild(option);
    });

    if (journal.getAllStudents().length === 0) {
        let option = document.createElement("option");
        option.textContent = "Нет студентов";
        option.value = "";
        select.appendChild(option);
    }
}


// =====================================
// 15. Общая функция обновления страницы
// =====================================

function updatePage() {
    renderStudents();
    updateStatistics();
    showFailedStudents();
}


// =====================================
// 16. Добавление студента через форму
// =====================================

document.getElementById("studentForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("studentName").value.trim();
        let ageText = document.getElementById("studentAge").value;
        let group = document.getElementById("studentGroup").value.trim();
        let gradeText = document.getElementById("studentGrade").value;

        let age = Number(ageText);
        let grade = Number(gradeText);

        if (name === "" || group === "" || ageText === "" || gradeText === "") {
            showNotification("Заполните все поля");
            return;
        }

        if (!Number.isInteger(age) || age < 1) {
            showNotification("Введите правильный возраст");
            return;
        }

        let newStudent = new Student(name, age, group, grade);

        if (journal.addStudent(newStudent)) {
            this.reset();

            updatePage();
            showNotification("Студент успешно добавлен");
        }
});


// =====================================
// 17. Поиск студента
// =====================================

document.getElementById("searchInput")
    .addEventListener("input", function() {

        let name = this.value.trim();
        let result = document.getElementById("searchResult");

        if (name === "") {
            result.textContent = "";
            return;
        }

        let student = journal.findStudent(name);

        if (student !== null) {
            result.textContent =
                "Найден студент: " + student.showInfo();
        } else {
            result.textContent = "Студент не найден";
        }
});


// =====================================
// 18. Изменение и удаление студента
// =====================================

document.getElementById("studentTable")
    .addEventListener("click", function(event) {

        let index = Number(event.target.dataset.index);

        if (!Number.isInteger(index)) {
            return;
        }

        let student = journal.getAllStudents()[index];

        if (!student) {
            return;
        }

        // Изменение оценки
        if (event.target.classList.contains("editButton")) {
            let newGrade = prompt(
                "Введите новую оценку для " + student.name
            );

            if (newGrade === null) {
                return;
            }

            if (newGrade.trim() === "") {
                showNotification("Введите оценку");
                return;
            }

            let grade = Number(newGrade);

            if (student.updateGrade(grade)) {
                updatePage();
                showNotification("Оценка успешно изменена");
            } else {
                showNotification("Оценка должна быть от 0 до 100");
            }
        }

        // Удаление студента
        if (event.target.classList.contains("deleteButton")) {
            if (confirm("Удалить студента " + student.name + "?")) {
                journal.removeStudent(student.name);

                updatePage();
                showNotification("Студент успешно удалён");
            }
        }
});


// =====================================
// 19. Назначение оценки преподавателем
// =====================================

document.getElementById("teacherForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let teacherIndex = Number(
            document.getElementById("teacherSelect").value
        );

        let studentIndex = Number(
            document.getElementById("teacherStudent").value
        );

        let gradeText = document.getElementById("teacherGrade").value;
        let grade = Number(gradeText);

        let student = journal.getAllStudents()[studentIndex];
        let teacher = teachers[teacherIndex];

        if (!student || !teacher || gradeText.trim() === "") {
            showNotification("Выберите преподавателя и студента, введите оценку");
            return;
        }

        if (teacher.assignGrade(student, grade)) {
            updatePage();
            this.reset();

            showNotification(
                teacher.name + " успешно назначил оценку студенту " +
                student.name
            );
        } else {
            showNotification("Не удалось назначить оценку");
        }
});


// =====================================
// 20. Вывод преподавателей
// =====================================

function showTeachers() {
    let block = document.getElementById("teacherList");

    block.innerHTML = "";

    teachers.forEach(function(teacher) {
        let paragraph = document.createElement("p");
        paragraph.textContent = teacher.showInfo();

        block.appendChild(paragraph);
    });
}


// =====================================
// 21. Запуск электронного журнала
// =====================================

showTeachers();
updatePage();
