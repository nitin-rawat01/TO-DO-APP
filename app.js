const todoForm = document.querySelector('form');
const todoInput = document.getElementById('todo-input');
const todoListUL = document.getElementById('todo-list'); // ul

let allTodos = getTodos(); 
console.log(allTodos);
updateTodoList();
// adding eventLisntener to todoForm because it contains both input field and button

todoForm.addEventListener('submit', function (e) {
    // prevent the page from reloading
    e.preventDefault();
    addTodo();
})

function addTodo(){
    // In this function we want to read the text from input field and add it to todo arrays
    const todoText = todoInput.value.trim();
    if(todoText.length > 0){
        // storing the todo as a object to store the status
        const todoObject  = {
            text: todoText,
            completed: false,
        }
        allTodos.push(todoObject);
        updateTodoList();
        // calling saveTodos function to add to the localstorage..after to do got updated
        saveTodos();
        todoInput.value = ""
    }
}
// any time value change in array we want to change our to do list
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
       
                <inpu   t type="checkbox" id="${todoID}">
               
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
    // we have to address todoLI because every li has its own delete button
    // accessing trash can button
    const deleteButton = todoLI.querySelector(".delete-button");
    deleteButton.addEventListener("click", function(){
        deleteTodoItem(todoIndex);
    })
    const checkbox = todoLI.querySelector("input");
    checkbox.addEventListener("change", () => {
        // change event: when state changes
        // we want to change the complete property of todo object from alltodos array
        allTodos[todoIndex].completed = checkbox.checked; // assigning the current state of the checkbox
        // checked return -> true or false
        saveTodos();
        
    })
    checkbox.checked = todo.complete;
    return (todoLI);

    // this is not a good method because here we are not using our allTodos arrays.
    // it would be better if we display the current state of the arrays..any change in the array will result in the change of todo list
    // const todoLI = document.createElement('li');
    // todoLI.innerText = todo;
    // todoListUL.append(todoLI); 
}

// we want to save the to-do list every time function changes
function  saveTodos(){
    // converting array into json string
    const todoJson = JSON.stringify(allTodos);
    // only string values are store in the local storage.
    localStorage.setItem("todos", todoJson);
    // we need to call saveTodos to save to local storage
}

function getTodos(){
    // if no to do save yet then getItem will return null
    // to prevent this we use ||
    const todos = localStorage.getItem("todos") || "[]";
    // JSON.parse(): convertin JSON string into JavaScript Objects:
    return( JSON.parse(todos));
}
//JSON.stingify(): convert JavaScript object into a JSON string
// working || (OR operator): value 1 || value 2
// if value 1 is truthy , first value is return does not evaluate second value. This is known as short-circuting.
// if value 2 is falsy, second value is return even if second value is false.
function deleteTodoItem(todoIndex){
    allTodos = allTodos.filter((_, i) => i !== todoIndex);
    saveTodos();
    updateTodoList();   
}


// functions we want to implement
// add: new todo using text field
// delete 
// save the to do in local storage.
//also save the status of a to do.(if it is complete ..then when reloading the page it should be checked off)