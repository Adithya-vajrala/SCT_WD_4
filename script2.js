function addTask() {
  const taskText = document.getElementById("taskInput").value.trim();
  const taskDateTime = document.getElementById("taskDateTime").value;

  if (taskText === "" || taskDateTime === "") {
    alert("Please enter task and date/time.");
    return;
  }

  const taskList = document.getElementById("taskList");

  const li = document.createElement("li");

  const taskInfo = document.createElement("div");
  taskInfo.className = "task-info";
  taskInfo.innerHTML = `<strong>${taskText}</strong><br><small>${taskDateTime}</small>`;

  const buttons = document.createElement("div");
  buttons.className = "task-buttons";

  // Complete
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.onclick = () => {
    taskInfo.classList.toggle("completed");
  };

  // Edit
  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️";
  editBtn.onclick = () => {
    const newText = prompt("Edit task:", taskText);
    if (newText) {
      taskInfo.innerHTML = `<strong>${newText}</strong><br><small>${taskDateTime}</small>`;
    }
  };

  // Delete
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.onclick = () => {
    taskList.removeChild(li);
  };

  buttons.appendChild(completeBtn);
  buttons.appendChild(editBtn);
  buttons.appendChild(deleteBtn);

  li.appendChild(taskInfo);
  li.appendChild(buttons);

  taskList.appendChild(li);

  document.getElementById("taskInput").value = "";
  document.getElementById("taskDateTime").value = "";
}
