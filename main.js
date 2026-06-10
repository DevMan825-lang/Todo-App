const inputField = document.getElementById("myTasks"); 
const addBtn = document.getElementById("addBtn"); 
const sectionContainer = document.querySelector(".my-to-do-container"); 

const getTodo = () =>{
    return JSON.parse(localStorage.getItem("todoListItems"));  
}; 
const addtodoListLocal = (array_To_do) =>{
        localStorage.setItem("todoListItems", JSON.stringify(array_To_do)); 
}
let array_To_do = getTodo() || []; 

const addTodoListDynamic = (currentElement) => {
     const myDiv = document.createElement("div"); 
    //  myDiv.setAttribute("id","myDivContainer"); 
     myDiv.setAttribute("class", "myDivs"); 
     const addData = `<li>${currentElement}</li> <button class="deleteBtn"><i class="fa-solid fa-trash-can"></i></delete>`;
     myDiv.innerHTML = addData; 
     console.log(addData); 
     sectionContainer.appendChild(myDiv); 
     console.log(sectionContainer); 
}
const addTodo = (e) => {
     e.preventDefault();  
     let todoListValue = inputField.value.trim(); 
     if(todoListValue === ""){
        alert("Add your to do first"); 
        return false; 
     }
     inputField.value = "";
     if(!array_To_do.includes(todoListValue)){
     array_To_do.push(todoListValue); 
     array_To_do = [...new Set(array_To_do)]; 
     console.log(array_To_do); 
     localStorage.setItem("todoListItems", JSON.stringify(array_To_do)); 
     console.log(sectionContainer); 
     addTodoListDynamic(todoListValue); 
     }
}

const showTodoList = () =>{
        console.log(array_To_do); 
        array_To_do.forEach(currentElement => {
            addTodoListDynamic(currentElement);
        });
}
showTodoList(); 

const removeTodoElement = (e) =>{
    const todoEleRemove = e.target; 
    const eleRemove = todoEleRemove.previousElementSibling.innerText; 
    const parentElement = todoEleRemove.parentElement; 
    console.log(parentElement); 
    array_To_do = array_To_do.filter((currentElement)=>{
        return currentElement !== eleRemove; 
    }); 
    addtodoListLocal(array_To_do); 
    parentElement.remove(); 
}

sectionContainer.addEventListener("click", (e)=>{
        e.preventDefault(); 
      if(e.target.classList.contains("deleteBtn")){
           removeTodoElement(e); 
      }
}); 
addBtn.addEventListener("click", (e) => {
    e.preventDefault(); 
    addTodo(e); 
}); 