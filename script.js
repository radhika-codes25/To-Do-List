const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const count = document.getElementById("count");

function updateCount() {
  const left = list.querySelectorAll("li:not(.done)").length;
  count.textContent = left + " task(s) remaining";
}

function addTask() {
  const text = input.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;

  const del = document.createElement("button");
  del.textContent = "Delete";

  span.addEventListener("click", function () {
    li.classList.toggle("done");
    updateCount();
  });
  del.addEventListener("click", function () {
    li.remove();
    updateCount();
  });

  li.appendChild(span);
  li.appendChild(del);
  list.appendChild(li);
  input.value = "";
  updateCount();
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addTask();
});
updateCount();