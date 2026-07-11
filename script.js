const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {

    const task = taskInput.value.trim();

    if(task === "") return;

    const li = document.createElement("li");

    li.innerHTML = `
        ${task}
        <button class="delete">Delete</button>
    `;

    li.querySelector(".delete").addEventListener("click", function(){
        li.remove();
    });

    taskList.appendChild(li);

    taskInput.value = "";
}