let taskList = document.getElementById("taskList");

window.onload = function(){
    loadTasks();
};

function addTask(){

    let taskInput = document.getElementById("taskInput");

    if(taskInput.value === ""){
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({
        text: taskInput.value,
        completed: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";

    loadTasks();
}

function loadTasks(){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span onclick="toggleTask(${index})">
                ${task.text}
            </span>

            <button class="delete-btn"
            onclick="deleteTask(${index})">
                Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

function toggleTask(index){

    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks[index].completed = !tasks[index].completed;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    loadTasks();
}

function deleteTask(index){

    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    loadTasks();
}