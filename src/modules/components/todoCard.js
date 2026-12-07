import "../styles/todoCard.style.css";

export default (obj, parent, completeFunction) => {
  const renderCard = () => {
    const card = document.createElement("div");
    card.className = "todo-card";
    card.innerHTML = `<h2>${obj.title}</h2><p>${obj.description}</p><h3>Due date:</h3><p>${obj.dueDate}</p><h3>Priorty:</h3><p>${obj.priority}</p><button class="btn delete">Borrar</button><input class="complete-check" type="checkbox" ${obj.complete ? "checked" : ""}>`;
    parent.appendChild(card);
    const checkbox = card.querySelector(".complete-check");
    checkbox.addEventListener("change", (e) => {
      completeFunction(e.currentTarget.checked);
    });
  };
  return renderCard();
};
