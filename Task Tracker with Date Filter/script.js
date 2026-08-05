let form = document.querySelector(".form");
let taskList = document.querySelector("#taskList");
let selectFilter = document.querySelector("#filter");

let taskArray = JSON.parse(localStorage.getItem("taskList")) || [];

let renderUI = (taskArray) => {
    taskList.innerHTML = "";
    taskArray.map(task => {
        let taskDiv = document.createElement("div");
        let h3 = document.createElement("h3");
        let span = document.createElement("span");
        let status = document.createElement("span");

        taskDiv.classList.add("task");
        status.classList.add("status");

        if (task.status === "Pending") {
            status.classList.add("pending");
        } else {
            status.classList.add("completed");
        }

        h3.innerText = task.taskName;
        status.innerHTML = task.status;
        span.innerHTML = task.date;

        taskDiv.append(h3, status, span);
        taskList.appendChild(taskDiv);
    })
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let taskName = form.title.value;
    let date = form.date.value;
    let status = form.status.value;

    if (taskName.trim() === "" || date.trim() === "") return alert("Task Name and Date is required");

    let taskObj = {
        taskName,
        date,
        status
    }

    taskArray.push(taskObj);
    localStorage.setItem("taskList", JSON.stringify(taskArray));

    renderUI(taskArray);
    form.reset();
})

selectFilter.addEventListener("change", (e) => {
    let value = e.target.value;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (value === "all") {
        renderUI(taskArray);
        return;
    }

    let filteredData = taskArray.filter((task) => {
        const taskDate = new Date(task.date);
        taskDate.setHours(0, 0, 0, 0);

        if (value === "upcoming") {
            return taskDate >= today;
        } else {
            return taskDate < today;
        }
    });

    renderUI(filteredData);

})



renderUI(taskArray);


