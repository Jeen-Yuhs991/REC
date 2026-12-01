// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAR O CONTROLLER
const petControllers = require("../controllers/petControllers.js")

// MOSTRA A PÁGINA DE CADASTRAR PET
router.get("/cadastrar", petControllers.renderizarCadastrar)

// CADASTRAR PET
router.post("/cadastrar", petControllers.criar)

// LISTAR PETS
router.get("/listar", petControllers.listar)

router.get("/", petControllers.listar)

// EXPORTAR O ROUTER
module.exports = router