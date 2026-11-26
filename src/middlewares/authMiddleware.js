const jwt = require("jsonwebtoken");

function autenticarToken(req, res, next) {
  const cabecalho = req.headers.authorization;

  if (!cabecalho) {
    return res.status(401).json({
      mensagem: "Token não informado."
    });
  }

  const token = cabecalho.split(" ")[1];

  try {
    const dadosUsuario = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.usuario = dadosUsuario;

    next();

  } catch (error) {
    return res.status(401).json({
      mensagem: "Token inválido ou expirado."
    });
  }
}

module.exports = autenticarToken;