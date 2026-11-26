const express = require("express");
const sequelize = require("./config/database");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

app.use("/", userRoutes);

app.get("/", (req, res) => {
  res.json({ mensagem: "Back-end funcionando!" });
});

app.get("/db-check", async (req, res) => {
  try {
    await sequelize.authenticate();

    res.status(200).json({
      mensagem: "Conexão com MySQL realizada com sucesso!"
    });
  } catch (error) {
    console.error("Erro completo do MySQL:", error);
    res.status(500).json({
      mensagem: "Falha na conexão com o MySQL."
    });
  }
});

module.exports = app;