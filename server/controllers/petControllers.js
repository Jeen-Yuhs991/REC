// IMPORTAÇÃO DO MODEL
const petModels = require("../models/petModels.js");
const tutorModels = require("../models/tutorModels.js")
// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {
  // LOGIN

  // CRUD
  // CREATE
  criar: async (req, res) => {
    try {
      // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
      const { nome, especie, raca, tutor_id } = req.body;

      // PASSA AS INFORMAÇÕES PRO MODEL
      await petModels.criarPet(nome, especie, raca, tutor_id);

      // REDIRECIONA PARA A PÁGINA DE LISTA DE tutor
      res.redirect("/pets");
    } catch (erro) {
      // MOSTRA O ERRO NO TERMINAL
      console.log(erro);
      // RENDERIZA A PÁGINA DE ERRO, MOSTRANDO PRO tutor UMA MENSAGEM
      res.render("erro", { erro, mensagem: "Erro ao criar o tutor" });
    }
  },
  // READ
// READ
listar: async (req, res) => {
    try {

        const listaPets = await petModels.listarPets()

        res.render("pets/listar", { listaPets })

    } catch (erro) {
        console.log(erro)
        res.render("erro", { erro, mensagem: "Erro ao listar os pets" })
    }
},

// MOSTRAR A PÁGINA DE CADASTRO
renderizarCadastrar: async (req, res) => {
    try {
        // BUSCA OS TUTORES CADASTRADOS
        const listaTutores = await tutorModels.listarTutores()

        // ENVIA OS TUTORES PARA O EJS
        res.render("pets/cadastrar", { listaTutores })

    } catch (erro) {
        console.log(erro)
        res.render("erro", { erro, mensagem: "Erro ao buscar tutores" })
    }
},

};
