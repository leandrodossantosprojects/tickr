import "../styles/newTodoModal.style.css";

export default (parentNode, selectOptions) => {
  const modal = document.createElement("dialog");
  const newTodoBtn = document.createElement("button");

  let title = document.createElement("input");
  let description = document.createElement("input");
  let dueDate = document.createElement("input");
  let priority = document.createElement("select");
  let list = document.createElement("select");
  let createBtn = document.createElement("button");
  let submit = {};

  modal.appendChild(title);
  modal.appendChild(description);
  modal.appendChild(dueDate);
  modal.appendChild(priority);
  modal.appendChild(list);
  modal.appendChild(createBtn);

  title.id = "dialog-title";
  description.id = "dialog-description";
  dueDate.id = "dialog-due-date";
  dueDate.type = "date";
  priority.id = "dialog-priority";
  list.id = "dialog-list-select";
  createBtn.id = "dialog-create-btn";
  newTodoBtn.id = "open-new-todo";
  newTodoBtn.textContent = "Add a todo";

  function selectFill(options) {
    if (!options) return;
    options.forEach((i) => {
      let select = modal.querySelector("#dialog-list-select");
      let option = document.createElement("option");
      option.textContent = i;
      select.appendChild(option);
    });
  }

  newTodoBtn.addEventListener("click", () => {
    modal.showModal();
  });

  createBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (title === "" || list === "") return;
    submit = {
      title: title.value,
      description: description.value,
      dueDate: dueDate.value,
      priority: priority.value,
      list: list.value,
    };
    title.value = "";
    description.value = "";
    dueDate.value = "";
    priority.value = "";
    list.value = "";
    modal.close();
    return submit;
  });

  selectFill(selectOptions);
  parentNode.appendChild(modal);
  parentNode.appendChild(newTodoBtn);
};
