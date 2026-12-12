const express = require("express");
const logger = require("./middlewares/logger");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = 3000;

// JSON verilerini okuyabilmek için Express yerleşik middleware'i
app.use(express.json());

// Her isteği kaydeden Logger middleware'i
app.use(logger);

// Görev rotalarını bağla
app.use("/tasks", taskRoutes);

// Ana sayfa kontrol ucu
app.get("/", (req, res) => {
  res.json({ message: "TASKFLOW API çalışıyor!" });
});

app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor`);
});