const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "../data/tasks.json");

// JSON dosyasından görevleri okuyan yardımcı fonksiyon
const readTasks = () => {
  const data = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(data);
};

// JSON dosyasına görevleri kaydeden yardımcı fonksiyon
const writeTasks = (tasks) => {
  fs.writeFileSync(dataPath, JSON.stringify(tasks, null, 2), "utf-8");
};

// 1. Tüm görevleri listele (GET /tasks)
const getAllTasks = (req, res) => {
  const tasks = readTasks();
  res.status(200).json(tasks);
};

// 2. Tek bir görevin detayını getir (GET /tasks/:id)
const getTaskById = (req, res) => {
  const tasks = readTasks();
  const taskId = Number(req.params.id);
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({ message: "Görev bulunamadı." });
  }

  res.status(200).json(task);
};

// 3. Yeni görev ekle (POST /tasks)
const createTask = (req, res) => {
  const tasks = readTasks();
  const { title, description, status, priority, assignee } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Görev başlığı (title) zorunludur." });
  }

  const newId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;

  const newTask = {
    id: newId,
    title,
    description: description || "",
    status: status || "pending",
    priority: priority || "medium",
    assignee: assignee || "Atanmadı",
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json(newTask);
};

// 4. Görevi güncelle (PUT /tasks/:id)
const updateTask = (req, res) => {
  const tasks = readTasks();
  const taskId = Number(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Güncellenecek görev bulunamadı." });
  }

  const { title, description, status, priority, assignee } = req.body;
  const currentTask = tasks[taskIndex];

  tasks[taskIndex] = {
    ...currentTask,
    title: title !== undefined ? title : currentTask.title,
    description: description !== undefined ? description : currentTask.description,
    status: status !== undefined ? status : currentTask.status,
    priority: priority !== undefined ? priority : currentTask.priority,
    assignee: assignee !== undefined ? assignee : currentTask.assignee,
  };

  writeTasks(tasks);
  res.status(200).json(tasks[taskIndex]);
};

// 5. Görevi sil (DELETE /tasks/:id)
const deleteTask = (req, res) => {
  const tasks = readTasks();
  const taskId = Number(req.params.id);
  const taskExists = tasks.some((t) => t.id === taskId);

  if (!taskExists) {
    return res.status(404).json({ message: "Silinecek görev bulunamadı." });
  }

  const updatedTasks = tasks.filter((t) => t.id !== taskId);
  writeTasks(updatedTasks);

  res.status(200).json({ message: "Görev başarıyla silindi." });
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};