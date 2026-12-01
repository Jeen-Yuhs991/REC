// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express");
const router = express.Router();

// IMPORTAR O CONTROLLER DO USUÁRIO
const tutorControllers = require("../controllers/tutorControllers.js");

// ROTAS DO USUÁRIOS
// LOGIN


// CRUD
// MOSTRA A PÁGINA DE CRIAR USUÁRIO
router.get("/cadastrar", (req, res) => {
  res.render("tutores/cadastrar");
});

// MANDAR AS INFORMAÇÕES DE CADASTRO PARA O CONTROLLER
router.post("/cadastrar", tutorControllers.criar);

// MOSTRA A PÁGINA DE EDITAR USUÁRIO
router.get("/editar/:id", tutorControllers.renderizarEditar);
router.post("/editar/:id", tutorControllers.editar);

// MOSTRA A PÁGINA DE LISTAR USUÁRIOS
router.get("/listar", tutorControllers.listar);

router.get("/", tutorControllers.listar);

// ROTA DE DELETAR UM USUÁRIO
router.post("/deletar/:id", tutorControllers.deletar);

// EXPORTAR O ROUTER
module.exports = router;
