const express = require("express");
const accountRoutes = require("./routes/account");

const app = express();
app.use(express.json());

const PORT = 3333;

// подключаем роуты
app.use("/", accountRoutes);

// проверка
app.get("/", (req, res) => {
  res.send("API работает ");
});

app.listen(PORT, () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});