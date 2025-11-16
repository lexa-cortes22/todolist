const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const completedCounter = document.getElementById("completed-counter");
const uncompletedCounter = document.getElementById("uncompleted-counter");
const searchBox = document.getElementById("search-box");
const prioritySelect = document.getElementById("priority-select");


function updateCounters() {
  const completedTasks = document.querySelectorAll(".completed").length;
  const uncompletedTasks = document.querySelectorAll("li:not(.completed)").length;

  completedCounter.textContent = completedTasks;
  uncompletedCounter.textContent = uncompletedTasks;
}

function addTask() {
  const task = inputBox.value.trim();
  if (!task) {
    alert("Escriba una tarea");
    console.log("No agrego ninguna tarea");

    return;
  }

  const li = document.createElement("li");

const priority = prioritySelect.value;
li.classList.add("prioridad-" + priority);

  li.innerHTML = `
    <label>
      <input type="checkbox">
      <span>${task}</span>
    </label>
    <span class="edit-btn">Editar</span>
    <span class="delete-btn">Eliminar</span>
    `;

  listContainer.appendChild(li);

  inputBox.value = " ";

  const checkbox = li.querySelector("input");
  const editBtn = li.querySelector(".edit-btn");
  const taskSpan = li.querySelector("span");
  const deleteBtn = li.querySelector(".delete-btn");

  // strike out the completed task
  checkbox.addEventListener("click", function () {
    li.classList.toggle("completed", checkbox.checked);
    updateCounters();
  });

  editBtn.addEventListener("click", function () {
    const update = prompt("Edit task:", taskSpan.textContent);
    if (update !== null) {
      taskSpan.textContent = update;
      li.classList.remove("completed");
      checkbox.checked = false;
      updateCounters();
    }
  });

  deleteBtn.addEventListener("click", function () {
    if (confirm("¿Usted está seguro de que desea eliminar esta tarea?")) {
      li.remove();
      updateCounters();
    }
  });
  updateCounters();
}

inputBox.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
  searchBox.addEventListener("keyup", searchTask);

  function searchTask() {
  const filter = searchBox.value.toLowerCase();
  const tasks = document.querySelectorAll("#list-container li");

  tasks.forEach(li => {
    const text = li.querySelector("span").textContent.toLowerCase();
    li.style.display = text.includes(filter) ? "" : "none";
  });
}
});
