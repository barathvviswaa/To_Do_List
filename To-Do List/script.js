const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

window.onload = loadTasks;

function addTask(){

    let task = taskInput.value.trim();

    if(task === ""){
        alert("Please enter a task.");
        return;
    }

    createTask(task,false);

    saveTasks();

    taskInput.value="";
}

function createTask(task,completed){

    const li=document.createElement("li");

    const span=document.createElement("span");
    span.innerText=task;

    if(completed){
        span.classList.add("completed");
    }

    span.onclick=function(){
        span.classList.toggle("completed");
        saveTasks();
    };

    const deleteBtn=document.createElement("button");
    deleteBtn.innerText="Delete";
    deleteBtn.className="delete";

    deleteBtn.onclick=function(){
        li.remove();
        saveTasks();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

function saveTasks(){

    let tasks=[];

    document.querySelectorAll("#taskList li").forEach(function(item){

        tasks.push({
            text:item.querySelector("span").innerText,
            completed:item.querySelector("span").classList.contains("completed")
        });

    });

    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function loadTasks(){

    let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function(task){
        createTask(task.text,task.completed);
    });

}