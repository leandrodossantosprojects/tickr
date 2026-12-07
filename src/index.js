import { lists, createList, createToDo } from "./modules/todos.js";
import renderUI from "./modules/components/mainUI.js";
import cards from "./modules/components/todoCard.js";
import newTodo from "./modules/components/newTodoModal.js";

//const lista = lists.insertList(createList("prueba", "pruebas"));
const misListas = lists();
misListas.getLists();

const tarea = "prueba";
const descripcion =
  "probando la logica de creacion de tareas, listas e inserción";
const due = new Date();
const priority = "urgente";

const lista = createList("probando", "testeo");

const todo = createToDo(tarea, descripcion, due, priority);

misListas.insertList(lista);
lista.insertTodo(todo);

misListas.getLists().forEach((list) => {
  console.log(list.getData());
  const todos = list.getData().todos;
  todos.forEach((tarea) => {
    console.log(tarea.getData());
  });
});

renderUI();
const mainContent = document.querySelector(".main-container");

misListas.getLists().forEach((list) => {
  console.log(list.getData());
  const todos = list.getData().todos;
  todos.forEach((tarea) => {
    cards(tarea.getData(), mainContent, tarea.completeStatusChange);
    cards;
  });
});

const listsOptions = () => {
  let options = [];
  misListas.getLists().forEach((list) => {
    options.push(list.getData().name);
  });
  return options;
};

console.log(listsOptions());

const optionsPlaceholder = ["opcion 1", "opcion 2", "opcion 3"];

newTodo(mainContent, optionsPlaceholder);
