import "../styles/todoCard.style.css";

export default (obj, parent) => {
  const renderCard = () => {
    const card = document.createElement("div");
    card.className = "todo-card";
    card.innerHTML = `<h2>${obj.title}</h2><p>${obj.description}</p><h3>Due date:</h3><p>${obj.dueDate}</p><h3>Priorty:</h3><p>${obj.priority}</p><button class="btn delete">Borrar</button><input class="complete" type="checkbox">`;
    parent.appendChild(card);
  };
  return renderCard();
};
