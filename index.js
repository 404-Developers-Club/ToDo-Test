class Task {
    constructor(taskName, elemental) {
        this.task = taskName
        this.element = elemental
        this.checked = false
    }
}

let inputBox
let templateTask
let taskList

// document.addEventListener("DOMContentLoaded", () => {

// }
// )



































document.addEventListener("DOMContentLoaded", () => {
    inputBox = document.getElementById('userInput')

    setInterval(() => {
        inputBox.value = new Date().toLocaleTimeString()
    },1000)

    templateTask = document.getElementById("item")
    position = document.getElementsByClassName("positioner")[0]
    if (localStorage.getItem("saveList") == null) {
        taskList = []
    } else {
        taskList = JSON.parse(localStorage.getItem("saveList"))
        //on start up
        for (let i = 0; i < taskList.length; i += 1)
        {
            //create the element for it
            taskElement = templateTask.content.cloneNode(true)
            taskElement.querySelector(".taskName").innerText = taskList[i].task
            taskElement.querySelector(".check").checked = taskList[i].checked
            taskList[i].element = taskElement.firstElementChild
            position.appendChild(taskElement)
        }
    }

    inputBox.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            
            //create the element for it
            taskElement = templateTask.content.cloneNode(true)
            const createTask = new Task(inputBox.value, taskElement.firstElementChild)

            
            taskElement.querySelector(".taskName").innerText = createTask.task
            position.appendChild(taskElement)
            taskList.push(createTask)
            localStorage.setItem("saveList", JSON.stringify(taskList))
            inputBox.value = ""
        }
    })
})

function deleteTask(event) {
    for (let i = 0; i < taskList.length; i += 1) {
        if (taskList[i].element == event.target.parentElement) {
            taskList.splice(i, 1)
            position.removeChild(event.target.parentElement)
            localStorage.setItem("saveList", JSON.stringify(taskList))
        }
    }
}

function saveCheck() {
    for (let i = 0; i < taskList.length; i += 1) {
        if (taskList[i].element == event.target.parentElement) {
            if (taskList[i].checked == true) {
                taskList[i].checked = false
            } else {
                taskList[i].checked = true
            }
        }
    }
    localStorage.setItem("saveList", JSON.stringify(taskList))
}
