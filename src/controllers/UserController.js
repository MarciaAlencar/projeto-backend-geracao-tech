
const User = require("../models/User");
const bcrypt = require("bcrypt");
const { gerarToken } = require("../services/authService");

// LOGIN
async function fazerLogin(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        mensagem: "Informe e-mail e senha."
      });
    }

    const usuario = await User.findOne({
      where: { email }
    });

    if (!usuario) {
      return res.status(401).json({
        mensagem: "E-mail ou senha incorretos."
      });
    }

    const senhaCorreta = await bcrypt.compare(
      password,
      usuario.password
    );

    if (!senhaCorreta) {
      return res.status(401).json({
        mensagem: "E-mail ou senha incorretos."
      });
    }

    const token = gerarToken(usuario);

    return res.status(200).json({
      mensagem: "Login realizado com sucesso!",
      token
    });

  } catch (error) {
    console.error("Erro ao fazer login:", error);

    return res.status(500).json({
      mensagem: "Erro ao realizar login."
    });
  }
}

// CADASTRAR USUÁRIO
async function criarUsuario(req, res) {
  try {
    const {
      firstname,
      surname,
      email,
      password,
      confirmPassword
    } = req.body;

    if (!firstname || !surname || !email || !password || !confirmPassword) {
      return res.status(400).json({
        mensagem: "Preencha todos os campos."
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        mensagem: "As senhas não coincidem."
      });
    }

    const usuarioExistente = await User.findOne({
      where: { email }
    });

    if (usuarioExistente) {
      return res.status(400).json({
        mensagem: "Este e-mail já está cadastrado."
      });
    }

    const senhaCriptografada = await bcrypt.hash(password, 10);

    const usuario = await User.create({
      firstname,
      surname,
      email,
      password: senhaCriptografada
    });

    return res.status(201).json({
      mensagem: "Usuário cadastrado com sucesso!",
      usuario: {
        id: usuario.id,
        firstname: usuario.firstname,
        surname: usuario.surname,
        email: usuario.email
      }
    });

  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);

    return res.status(500).json({
      mensagem: "Erro ao cadastrar usuário."
    });
  }
}

// BUSCAR USUÁRIO
async function buscarUsuario(req, res) {
  try {
    const { id } = req.params;

    const usuario = await User.findByPk(id, {
      attributes: ["id", "firstname", "surname", "email"]
    });

    if (!usuario) {
      return res.status(404).json({
        mensagem: "Usuário não encontrado."
      });
    }

    return res.status(200).json(usuario);

  } catch (error) {
    console.error("Erro ao buscar usuário:", error);

    return res.status(500).json({
      mensagem: "Erro ao buscar usuário."
    });
  }
}

// ATUALIZAR USUÁRIO
async function atualizarUsuario(req, res) {
  try {
    const { id } = req.params;
    const { firstname, surname, email, password, confirmPassword } = req.body;

    const usuario = await User.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        mensagem: "Usuário não encontrado."
      });
    }

    if (password && password !== confirmPassword) {
      return res.status(400).json({
        mensagem: "As senhas não coincidem."
      });
    }

    if (email && email !== usuario.email) {
      const emailExistente = await User.findOne({
        where: { email }
      });

      if (emailExistente) {
        return res.status(400).json({
          mensagem: "Este e-mail já está cadastrado."
        });
      }
    }

    const dadosAtualizados = {};

    if (firstname) dadosAtualizados.firstname = firstname;
    if (surname) dadosAtualizados.surname = surname;
    if (email) dadosAtualizados.email = email;

    if (password) {
      dadosAtualizados.password = await bcrypt.hash(password, 10);
    }

    if (Object.keys(dadosAtualizados).length === 0) {
      return res.status(400).json({
        mensagem: "Informe pelo menos um dado para atualizar."
      });
    }

    await usuario.update(dadosAtualizados);

    return res.status(204).send();

  } catch (error) {
    console.error("Erro ao atualizar usuário:", error);

    return res.status(500).json({
      mensagem: "Erro ao atualizar usuário."
    });
  }
}

// EXCLUIR USUÁRIO
async function excluirUsuario(req, res) {
  try {
    const { id } = req.params;

    const usuario = await User.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        mensagem: "Usuário não encontrado."
      });
    }

    await usuario.destroy();

    return res.status(204).send();

  } catch (error) {
    console.error("Erro ao excluir usuário:", error);

    return res.status(500).json({
      mensagem: "Erro ao excluir usuário."
    });
  }
}

module.exports = {
  fazerLogin,
  criarUsuario,
  buscarUsuario,
  atualizarUsuario,
  excluirUsuario
};
