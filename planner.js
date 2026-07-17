/*=========================================
 Academic Planner
=========================================*/

const courseInput=document.getElementById("courseInput");
const taskInput=document.getElementById("taskInput");
const dateInput=document.getElementById("dateInput");
const priorityInput=document.getElementById("priorityInput");

const addTask=document.getElementById("addTask");

const taskList=document.getElementById("taskList");

const total=document.getElementById("totalTasks");
const completed=document.getElementById("completedTasks");

let tasks=JSON.parse(localStorage.getItem("planner"))||[];

render();

addTask.addEventListener("click",addNewTask);

function addNewTask(){

const course=courseInput.value.trim();

const task=taskInput.value.trim();

const date=dateInput.value;

const priority=priorityInput.value;

if(course===""||task===""||date===""){

alert("Please complete all fields.");

return;

}

tasks.push({

course,

task,

date,

priority,

done:false

});

save();

courseInput.value="";
taskInput.value="";
dateInput.value="";
priorityInput.value="Medium";

}

function save(){

localStorage.setItem("planner",JSON.stringify(tasks));

render();

}

function render(){

taskList.innerHTML="";

let doneCount=0;

tasks.forEach((item,index)=>{

if(item.done) doneCount++;

const li=document.createElement("li");

li.className=item.done?"task completed":"task";

let priorityColor="#22c55e";

if(item.priority==="High") priorityColor="#ef4444";

if(item.priority==="Medium") priorityColor="#f59e0b";

li.innerHTML=`

<div class="task-info">

<h4>${item.course}</h4>

<p>${item.task}</p>

<small>📅 ${item.date}</small>

<br>

<small style="color:${priorityColor};font-weight:bold;">

${item.priority} Priority

</small>

</div>

<div class="task-actions">

<button class="complete">

${item.done?"Undo":"Complete"}

</button>

<button class="delete">

Delete

</button>

</div>

`;

li.querySelector(".complete").onclick=()=>{

tasks[index].done=!tasks[index].done;

save();

};

li.querySelector(".delete").onclick=()=>{

if(confirm("Delete this task?")){

tasks.splice(index,1);

save();

}

};

taskList.appendChild(li);

});

total.textContent=tasks.length;

completed.textContent=doneCount;

}