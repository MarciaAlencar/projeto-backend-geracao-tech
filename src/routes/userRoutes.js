const express = require("express");
const router = express.Router();
const autenticarToken = require("../middlewares/authMiddleware");
const {
  fazerLogin,
  criarUsuario,
  buscarUsuario,
  atualizarUsuario,
  excluirUsuario
} = require("../controllers/UserController");


router.post("/v1/user", criarUsuario);
router.post("/v1/user/login", fazerLogin);
router.get("/v1/user/:id", autenticarToken, buscarUsuario);
router.put("/v1/user/:id", autenticarToken, atualizarUsuario);
router.delete("/v1/user/:id", autenticarToken, excluirUsuario);
module.exports = router;
  

