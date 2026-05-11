// حركة النزول السلس عند الضغط على القائمة
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        section.scrollIntoView({ behavior: 'smooth' });
    });
});

console.log("Portfolio Loaded Successfully!");
const text = "مطور واجهات أمامية وطالب جغرافيا..";
let i = 0;
function typeWriter() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100); // سرعة الكتابة
    }
}
typeWriter(); // تشغيل التأثير أول ما الموقع يفتح
// 1. أول ما الصفحة تفتح، حمل المهام المحفوظة
document.addEventListener('DOMContentLoaded', getTasks);

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") return;

    // إنشاء العنصر في الصفحة
    createTaskElement(task);

    // 2. حفظ المهمة في الـ Local Storage
    saveLocalTasks(task);

    input.value = "";
}

function createTaskElement(task) {
    let li = document.createElement("li");
    li.innerHTML = `<span>${task}</span> <button class="delete-btn" onclick="removeTask(this)">حذف</button>`;
    document.getElementById("taskList").appendChild(li);
}

// 3. وظيفة الحفظ في ذاكرة المتصفح
function saveLocalTasks(task) {
    let tasks;
    if (localStorage.getItem("tasks") === null) {
        tasks = [];
    } else {
        tasks = JSON.parse(localStorage.getItem("tasks"));
    }
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 4. وظيفة استعادة المهام عند فتح الموقع
function getTasks() {
    let tasks;
    if (localStorage.getItem("tasks") === null) {
        tasks = [];
    } else {
        tasks = JSON.parse(localStorage.getItem("tasks"));
    }
    tasks.forEach(function(task) {
        createTaskElement(task);
    });
}

// 5. وظيفة الحذف من الصفحة والذاكرة
function removeTask(button) {
    let taskItem = button.parentElement;
    let taskText = taskItem.querySelector('span').innerText;
    
    // مسح من الصفحة
    taskItem.remove();

    // مسح من الذاكرة
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    tasks.splice(tasks.indexOf(taskText), 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}