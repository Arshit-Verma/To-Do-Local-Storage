document.addEventListener("DOMContentLoaded", () => {
    const todoInput = document.getElementById('todo-input')
    const addTaskButton = document.getElementById("add-task-btn")
    const todolist = document.getElementById('todo-list')


    let tasks = JSON.parse(localStorage.getItem("tasks")) || [] // Loads saved tasks from browser storage; if none exist, starts with an empty array.
    tasks.forEach(task => renderTask(task))

    addTaskButton.addEventListener('click', () => {
        const taskText = todoInput.value.trim() // getting the text input
        if(taskText == "") return;
        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        }
        tasks.push(newTask)
        saveTasks(); // Pushing to local storage
        renderTask(newTask)
        todoInput.value = "" // Clearing the input
        console.log(tasks)
    })

    function renderTask(task){
        const li = document.createElement("li")
        if(task.completed) li.classList.add("completed")
        li.setAttribute("data-id",task.id)
        li.innerHTML = `
        <span>${task.text}</span>
        <button>Delete</button>
        `;
        li.addEventListener('click', (e) => {
            if(e.target.tagName === "BUTTON") return
            task.completed = !task.completed
            li.classList.toggle('completed')
            saveTasks(); // because some prop were modified
        })

        li.querySelector('button').addEventListener('click', (e) => {
            e.stopPropagation() // prevents even bubbling
            tasks = tasks.filter((t) => t.id !== task.id)
            li.remove()
            saveTasks()
        })
        todolist.appendChild(li)

    }
    // Saving the tasks into local array
    function saveTasks(){
        localStorage.setItem("tasks", JSON.stringify(tasks)) // setItem takes value only as string , so we have to use JSON
    }
})

/* As soon as the page loads read from the local storage, grab all the tasks and store them in tasks array and then 
using loop call the function renderTask on all the tasks in the task array*/