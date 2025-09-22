const taskInput = document.getElementById("taskInput")
const addTaskBtn = document.getElementById("addTaskBtn")
const taskList = document.getElementById("taskList")

window.onload = () => {
    const savedTASKS = JSON.parse(localStorage.getItem("tasks"))
}