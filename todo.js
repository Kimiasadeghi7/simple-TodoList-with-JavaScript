const todoInput = document.querySelector(".todo-input")
const todoButton = document.querySelector(".todo-button")
const todoList = document.querySelector(".todolist")
const todoSelect = document.querySelector(".todo-select")

todoButton.addEventListener("click",addToDo)
function addToDo(e){
    e.preventDefault()
    
    const todoDiv = document.createElement('div')
    todoDiv.classList.add("todo")
    const newDiv = `
                    <li>${todoInput.value}</li>
                    <span><i class="fa fa-check-square" aria-hidden="true"></i></span>
                    <span><i class="fa fa-trash" aria-hidden="true"></i></span>
                `
    todoDiv.innerHTML = newDiv
    todoList.appendChild(todoDiv)
    localStoregeTodo(todoInput.value)
    todoInput.value = ""
}
todoList.addEventListener("click",checkRemove)
function checkRemove(e){
    // console.log(e.target.classList);
    const item = e.target
    const classlist = [...e.target.classList]
    if (classlist[1] === "fa-check-square"){
        const todos = item.parentElement.parentElement
        todos.classList.toggle("complete")
    }else if(classlist[1] === "fa-trash"){
        const todos = item.parentElement.parentElement
        removeLocalTodo(todos)
        todos.remove()
    }
    
}

todoSelect.addEventListener("click" , selectTodo)
function selectTodo(e){
    // console.log(e.target.value);;
    const todos =  document.querySelectorAll('.todolist .todo');
    todos.forEach((todo)=>{
        switch(e.target.value){
            case "All" :
                todo.style.display = "flex"
                break
            case "Completed" :
                if (todo.classList.contains("complete")){
                    todo.style.display = "flex"
                }else{
                    todo.style.display = "none"
                }
                break;
            case "Uncompleted" :
                if (!todo.classList.contains("complete")){
                    todo.style.display = "flex"
                }else{
                    todo.style.display = "none"
                } 
                break;
        }
    })
}

function localStoregeTodo(todo){
    let savedTodos = localStorage.getItem('todos') 
    ? JSON.parse(localStorage.getItem('todos') ) 
    : []
    savedTodos.push(todo)
    localStorage.setItem('todos',JSON.stringify(savedTodos))
}

document.addEventListener("DOMContentLoaded",getLocalTodo)
function getLocalTodo (){
    let savedTodos = localStorage.getItem('todos') 
    ? JSON.parse(localStorage.getItem('todos') ) 
    : []
    savedTodos.forEach((todo)=>{
        const todoDiv = document.createElement('div')
        todoDiv.classList.add("todo")
        const newDiv = `
                    <li>${todo}</li>
                    <span><i class="fa fa-check-square" aria-hidden="true"></i></span>
                    <span><i class="fa fa-trash" aria-hidden="true"></i></span>
                `
        todoDiv.innerHTML = newDiv
        todoList.appendChild(todoDiv)

    })
}


function removeLocalTodo(todo){
    // console.log(todo.children[0].innerHTML);
    let savedTodos = localStorage.getItem('todos') 
    ? JSON.parse(localStorage.getItem('todos') ) 
    : []
    const filterTodo = savedTodos.filter((t) => 
        t !=todo.children[0].innerHTML)
    localStorage.setItem("todos",JSON.stringify(filterTodo))

}