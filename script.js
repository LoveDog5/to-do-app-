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
    enableDrag(pill)
    document.querySelector(`.column[data-priority="${priority}"].task-list`)
        .appendChild(taskPill);
    updateCounts()
    taskForm.reset();

});
function calculateETA(deadline) {
    const now = new Date();
    const end = new Date(deadline);
    const difference = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
    return difference >= 0 ? `${difference}days` : "Overdue";
}

function enableDrag(task) {
    task.addEventListener("dragstart", () => {
        task.classList.add("dragging")
    });
    task.addEventListener("dragend", () => {
        task.classList.remove("dragging")
    });
}
document.querySelectorAll(".task-list").forEach(list => {
    list.addEventListener("dragover", e => {
        e.preventDefault();
        const dragging = document.querySelector(".dragging");
        if (dragging) list.appendChild(dragging);
    });
});
function updateCounts() {
    document.querySelectorAll(".column").forEach(column => {
        const count = column.querySelectorAll(".task-pill").length;
        column.querySelector(".count").innerText = count;
    });

}


