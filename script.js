
// الوصول إلى عناصر HTML باستخدام DOM
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const remaining = document.getElementById("remaining");
const deleteCompleted = document.getElementById("deleteCompleted");
const filterButtons = document.querySelectorAll(".filter");

// مصفوفة لتخزين المهام
let tasks = [];

// تحديد الفلتر الحالي
let currentFilter = "all";

// إضافة مهمة جديدة
function addTask() {
    const taskText = taskInput.value.trim();

    // التأكد من أن الحقل ليس فارغاً
    if (taskText === "") {
        alert("يرجى كتابة المهمة أولاً!");
        return;
    }

    // إنشاء مهمة جديدة
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    renderTasks();
}

// عرض المهام على الصفحة
function renderTasks() {

    taskList.innerHTML = "";

    // تصفية المهام حسب الزر المختار
    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    // إنشاء عناصر المهام
    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        // مربع تحديد المهمة
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            renderTasks();
        });

        // نص المهمة
        const span = document.createElement("span");
        span.textContent = task.text;

        // زر حذف المهمة
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "حذف";

        deleteBtn.addEventListener("click", function() {
            tasks = tasks.filter(item => item.id !== task.id);
            renderTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    // إظهار رسالة عند عدم وجود مهام
    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    // حساب المهام المتبقية
    const activeTasks = tasks.filter(task => !task.completed).length;

    remaining.innerHTML = `المهام المتبقية: <span>${activeTasks}</span>`;
}

// حدث زر الإضافة
addBtn.addEventListener("click", addTask);

// إضافة المهمة عند الضغط على Enter
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// حذف جميع المهام المكتملة
deleteCompleted.addEventListener("click", function() {
    tasks = tasks.filter(task => !task.completed);
    renderTasks();
});

// أحداث أزرار التصفية
filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        // تغيير الزر النشط
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();
    });
});

// عرض القائمة عند فتح الموقع
renderTasks();
