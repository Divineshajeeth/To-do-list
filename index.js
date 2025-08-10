// const taskInput = document.getElementById('taskInput');
// const addTaskBtn = document.getElementById('addTaskBtn');
// const taskList = document.getElementById('taskList');

// let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// function saveTasks() {
//     localStorage.setItem('tasks', JSON.stringify(tasks));
// }

// function renderTasks() {
//     taskList.innerHTML = ''; 
//     tasks.forEach((task, index) => {
//         const listItem = document.createElement('li');
//         listItem.innerHTML = `
//             <span>${task.text}</span>
//             <button class="delete-btn" data-index="${index}">Delete</button>
//         `;
//         taskList.appendChild(listItem);
//     });
// }

// function addTask() {
//     const taskText = taskInput.value.trim();
//     if (taskText !== '') {
//         tasks.push({ text: taskText, completed: false });
//         taskInput.value = ''; 
//         saveTasks();
//         renderTasks();
//     }
// }

// function deleteTask(index) {
//     tasks.splice(index, 1);
//     saveTasks();
//     renderTasks();
// }


// addTaskBtn.addEventListener('click', addTask);

// taskList.addEventListener('click', (event) => {
//     if (event.target.classList.contains('delete-btn')) {
//         const index = event.target.dataset.index;
//         deleteTask(index);
//     }
// });

function addTask() {
    const taskInput = document.getElementById("enterId").value.trim(); if (taskInput === "") {
        alert("Please Enter The Task.");
        return;
    } let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(taskInput); localStorage.setItem("tasks", JSON.stringify(tasks)); document.getElementById("enterId").value = ""; displayTasks();
} function displayTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks"));
    document.getElementById("task").innerHTML = tasks.map((task, index) => `<li>${task} <button onclick="deleteTask(${index})">x</button></li>`)
        .join("");
}
window.onload = displayTasks; function deleteTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}