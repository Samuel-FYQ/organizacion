const list = document.getElementById("sortable");
let draggedItem = null;

list.addEventListener("dragstart", (e) => {
  draggedItem = e.target;
  e.target.classList.add("dragging");
});

list.addEventListener("dragend", (e) => {
  e.target.classList.remove("dragging");
  draggedItem = null;
});

list.addEventListener("dragover", (e) => {
  e.preventDefault();
  const afterElement = getDragAfterElement(list, e.clientY);
  if (afterElement == null) {
    list.appendChild(draggedItem);
  } else {
    list.insertBefore(draggedItem, afterElement);
  }
});

function getDragAfterElement(container, y) {
  const items = [...container.querySelectorAll("li:not(.dragging)")];
  return items.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function checkOrder() {
  const correctOrder = ["Célula", "Tejido", "Órgano", "Aparato", "Organismo"];
  const currentOrder = [...list.querySelectorAll("li")].map(li => li.textContent.trim());

  const message = document.getElementById("code-message");
  if (JSON.stringify(currentOrder) === JSON.stringify(correctOrder)) {
    message.textContent = "✅ ¡Correcto! El código final es: 6";
    message.style.color = "#27ae60";
  } else {
    message.textContent = "❌ El orden no es correcto. Intenta de nuevo.";
    message.style.color = "#c0392b";
  }
}