// ===============================
// Modern Structured Task App
// ===============================

class TaskApp {

  constructor() {

    // ===== STATE =====
    this.tasks = [];

    // ===== DOM REFERENCES =====
    this.titleInput = document.getElementById("titleInput");
    this.addBtn = document.getElementById("addBtn");
    this.taskList = document.getElementById("taskList");
    this.totalSpan = document.getElementById("total");
    this.completedSpan = document.getElementById("completed");

    // ===== EVENT BINDING =====
    this.addBtn.addEventListener("click", () => this.addTask());

    // Enter key support
    this.titleInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.addTask();
      }
    });

    // ===== INITIALIZATION =====
    this.init();
  }

  // ===============================
  // Lifecycle Method (like ngOnInit)
  // ===============================
  init() {
    this.loadFromStorage();
    this.render();
  }

  // ===============================
  // Add New Task
  // ===============================
  addTask() {

    const title = this.titleInput.value.trim();

    if (!title) return;

    const newTask = {
      id: Date.now(),
      title: title,
      completed: false
    };

    this.tasks.push(newTask);

    this.titleInput.value = "";

    this.saveToStorage();
    this.render();
  }

  // ===============================
  // Toggle Task Completion
  // ===============================
  toggleTask(id) {

    this.tasks = this.tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    this.saveToStorage();
    this.render();
  }

  // ===============================
  // Delete Task
  // ===============================
  deleteTask(id) {

    this.tasks = this.tasks.filter(task => task.id !== id);

    this.saveToStorage();
    this.render();
  }

  // ===============================
  // Render UI
  // ===============================
  render() {

    this.taskList.innerHTML = "";

    if (this.tasks.length === 0) {
      this.taskList.innerHTML = `
        <p style="text-align:center; opacity:0.6;">
          No tasks yet. Add something productive 🚀
        </p>
      `;
    }

    this.tasks.forEach(task => {

      const taskDiv = document.createElement("div");
      taskDiv.className = "task";

      if (task.completed) {
        taskDiv.classList.add("done");
      }

      taskDiv.innerHTML = `
        <span>${task.title}</span>
        <div>
          <button class="completeBtn">✔</button>
          <button class="deleteBtn">✖</button>
        </div>
      `;

      // Complete Button
      taskDiv.querySelector(".completeBtn")
        .addEventListener("click", () => this.toggleTask(task.id));

      // Delete Button
      taskDiv.querySelector(".deleteBtn")
        .addEventListener("click", () => this.deleteTask(task.id));

      this.taskList.appendChild(taskDiv);
    });

    this.updateStats();
  }

  // ===============================
  // Update Stats Section
  // ===============================
  updateStats() {

    const total = this.tasks.length;
    const completed = this.tasks.filter(t => t.completed).length;

    this.totalSpan.textContent = total;
    this.completedSpan.textContent = completed;
  }

  // ===============================
  // Save to Local Storage
  // ===============================
  saveToStorage() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  // ===============================
  // Load from Local Storage
  // ===============================
  loadFromStorage() {
    const stored = localStorage.getItem("tasks");
    this.tasks = stored ? JSON.parse(stored) : [];
  }

}

// ===============================
// Bootstrap Application
// ===============================
new TaskApp();