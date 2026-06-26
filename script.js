//write JavaScript code here
const taskForm = document.getElementById("taskForm");
taskForm.addEventListener("submit", function (e) { 
    e.preventDefault();
    const task = document.getElementById("taskInput").value;
    const priority = document.getElementById("priorityInput").value;
    const deadline = document.getElementById("deadlineInput").value;
    const taskPill = document.createElement("div");
    taskPill.className = "task-pill";
    const eta = calculateETA(deadline);
    taskPill.innerHTML = `
    <strong>${task}</strong>
    <div>ETA:${eta}</div>
    `;
    document.querySelector(`.column[data-priority="${priority}"].task-list`)
    .appendChild(taskPill);
    taskForm.reset();
    
});
function calculateETA(deadline) { 
    const now = new Date();
    const end = new Date(deadline);
    const difference = Math.ceil((end - now)/(1000 * 60 * 60 * 24));
    return difference>=0?`${difference}days`:"Overdue";
}


