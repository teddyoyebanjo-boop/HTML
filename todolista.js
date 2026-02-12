let input = document.querySelector("#input-box");
let addBtn = document.getElementById("add-to-task");
let list = document.getElementById("list");

addBtn.addEventListener("click", function() {
    if (input.value === "") {
        alert("Please add a task");
    }
    else {
        let li = document.createElement("li");
        li.innerHTML = input.value;
        list.append(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.append(span);
        input.value = "";
        saveTask();
    }
})

list.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveTask();
    }
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveTask();
    }
})

function saveTask() {
    localStorage.setItem("to-do-list", list.innerHTML);
}

function displayTask() {
    list.innerHTML = localStorage.getItem("to-do-list");
}

displayTask();