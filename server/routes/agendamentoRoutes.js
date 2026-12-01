// IMPORTAÇÃO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAÇÃO DO CONTROLLER
const agendamentoControllers = require("../controllers/agendamentoControllers.js")

// MOSTRAR PÁGINA DE CADASTRO
router.get("/cadastrar", agendamentoControllers.renderizarCadastrar)

// CADASTRAR
router.post("/cadastrar", agendamentoControllers.criar)

// LISTAR
router.get("/listar", agendamentoControllers.listar)

router.get("/", agendamentoControllers.listar)

// MOSTRAR PÁGINA DE EDIÇÃO
router.get("/editar/:id", agendamentoControllers.renderizarEditar)

// EDITAR
router.post("/editar/:id", agendamentoControllers.editar)

// EXPORTAR O ROUTER
module.exports = router