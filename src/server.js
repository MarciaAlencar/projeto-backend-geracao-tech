require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/database");
require("./models/User");

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    console.log("Banco de dados conectado e tabelas sincronizadas!");

    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error("Erro ao iniciar o servidor:", error);
  }
}

iniciarServidor();