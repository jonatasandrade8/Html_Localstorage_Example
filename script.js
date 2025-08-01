// Array que armazena as tarefas (simulação em tempo real)
let tasks = [];

// Carrega tarefas do "banco de dados" localStorage
window.onload = () => {
  const storedTasks = localStorage.getItem("tasks");
  if (storedTasks) {
    tasks = JSON.parse(storedTasks); // converte de string para array
    renderTasks();
  }
};

// Adiciona uma nova tarefa
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText !== "") {
    tasks.push(taskText); // insere no array
    taskInput.value = ""; // limpa o campo
    saveTasks();          // salva no banco de dados (localStorage)
    renderTasks();        // atualiza a tela
  }
}

// Remove uma tarefa pelo índice
function removeTask(index) {
  tasks.splice(index, 1); // remove do array
  saveTasks();            // atualiza o localStorage
  renderTasks();          // atualiza a tela
}

// Salva o array de tarefas no localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Mostra todas as tarefas na tela
function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = ""; // limpa a lista

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remover";
    removeBtn.onclick = () => removeTask(index);

    li.appendChild(removeBtn);
    taskList.appendChild(li);
  });
}
