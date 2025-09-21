const todoForm = document.querySelector('form');
const todoInput = document.getElementById('todo-input');
const todoListUL = document.getElementById('todo-list'); 

let allTodos = getTodos(); 
updateTodoList();

todoForm.addEventListener('submit', function (e) {
    // prevent the page from reloading
    e.preventDefault();
    addTodo();
})

function addTodo(){
  
    const todoText = todoInput.value.trim();
    if(todoText.length > 0){
       
        const todoObject  = {
            text: todoText,
            completed: false,
        }
        allTodos.push(todoObject);
        updateTodoList();
      
        saveTodos();
        todoInput.value = ""
    }
}

function updateTodoList(){
    todoListUL.innerHTML = "";
    allTodos.forEach((todo, todoIndex) => {
        todoItem = createTodoItem(todo, todoIndex);
        todoListUL.append(todoItem)
    })
}

function createTodoItem(todo, todoIndex){
    const todoID = "todo-"+ todoIndex;
    const todoLI = document.createElement('li');
    const todoText = todo.text;
    todoLI.className = "todo";
    todoLI.innerHTML = `
       
                <input type="checkbox" id="${todoID}">
               
                <label class="custom-checkbox" for="${todoID}">
                    <span  class="material-symbols-outlined"> check </span>
                </label>
               
                <label for="${todoID}" class="todo-text">
                    ${todoText}
                </label>
                <button  class="delete-button">
                    <span class="material-symbols-outlined">delete</span>
                </button>
    `
    
    const deleteButton = todoLI.querySelector(".delete-button");
    deleteButton.addEventListener("click", function(){
        deleteTodoItem(todoIndex);
    })
    const checkbox = todoLI.querySelector("input");
    checkbox.addEventListener("change", () => {
       
        allTodos[todoIndex].completed = checkbox.checked;
       
        saveTodos();
        
    })
    checkbox.checked = todo.complete;
    return (todoLI);

  
}


function  saveTodos(){
    const todoJson = JSON.stringify(allTodos);
    localStorage.setItem("todos", todoJson);
}

function getTodos(){
   
    const todos = localStorage.getItem("todos") || "[]";
    return( JSON.parse(todos));
}

function deleteTodoItem(todoIndex){
    allTodos = allTodos.filter((_, i) => i !== todoIndex);
    saveTodos();
    updateTodoList();   
}

// App functionality 
// functions we want to implement
// add: new todo using text field
// delete 
// save the to do in local storage.
//also save the status of a to do.(if it is complete ..then when reloading the page it should be checked off)