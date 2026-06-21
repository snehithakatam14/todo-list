const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

const allBtn = document.getElementById("all-btn");
const activeBtn = document.getElementById("active-btn");
const completedBtn = document.getElementById("completed-btn");
const clearAllBtn = document.getElementById("clear-all-btn");

const taskCount = document.getElementById("task-count");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update task counter
function updateTaskCount() {
    const remainingTasks = tasks.filter(task => !task.completed).length;
    taskCount.textContent = `${remainingTasks} task${remainingTasks !== 1 ? "s" : ""} remaining`;
}


// Create task 
function createTaskElement(taskData) {

    const task = document.createElement("div");

    const left = document.createElement("div");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = taskData.completed;

    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskData.text;

    if (taskData.completed) {
        taskSpan.classList.add("completed");
    }

    // EDIT BUTTON
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.classList.add("edit-btn");

    // DELETE BUTTON
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";

    checkbox.addEventListener("change", function () {

        taskData.completed = checkbox.checked;

        if (checkbox.checked) {
            taskSpan.classList.add("completed");
        } else {
            taskSpan.classList.remove("completed");
        }

        saveTasks();
        updateTaskCount();
    });

    // EDIT TASK
    editBtn.addEventListener("click", function(){

        const newText = prompt("Edit task:", taskData.text);

        if(newText === null){
            return;
        }

        const trimmedText = newText.trim();

        if(trimmedText === ""){
            return;
        }

        taskData.text = trimmedText;

        taskSpan.textContent = trimmedText;

        saveTasks();

    });

    // DELETE TASK
    deleteBtn.addEventListener("click", function () {

        tasks = tasks.filter(t => t !== taskData);

        saveTasks();
        updateTaskCount();

        task.remove();
    });

    left.appendChild(checkbox);
    left.appendChild(taskSpan);

    task.appendChild(left);

    // RIGHT SIDE BUTTONS
    const actions = document.createElement("div");

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    task.appendChild(actions);

    todoList.appendChild(task);
}

// Load tasks
tasks.forEach(function(taskData){
    createTaskElement(taskData);
});

updateTaskCount();

// Add task
todoForm.addEventListener("submit", function(event){

    event.preventDefault();

    const taskText = todoInput.value.trim();

    if(taskText === ""){
        return;
    }

    const taskData = {
        text: taskText,
        completed: false
    };

    tasks.push(taskData);

    saveTasks();

    createTaskElement(taskData);

    updateTaskCount();

    todoInput.value = "";
});

// ALL
allBtn.addEventListener("click", function(){

    const taskElements = document.querySelectorAll("#todo-list > div");

    taskElements.forEach(function(task){
        task.style.display = "flex";
    });

});

// Active
activeBtn.addEventListener("click", function(){

    const taskElements = document.querySelectorAll("#todo-list > div");

    taskElements.forEach(function(task){

        const checkbox = task.querySelector("input");

        if(checkbox.checked){
            task.style.display = "none";
        }
        else{
            task.style.display = "flex";
        }

    });

});

// Complete
completedBtn.addEventListener("click", function(){

    const taskElements = document.querySelectorAll("#todo-list > div");

    taskElements.forEach(function(task){

        const checkbox = task.querySelector("input");

        if(checkbox.checked){
            task.style.display = "flex";
        }
        else{
            task.style.display = "none";
        }

    });

});
clearAllBtn.addEventListener("click", function(){

    tasks = [];

    todoList.innerHTML = "";

    saveTasks();

    updateTaskCount();

});
