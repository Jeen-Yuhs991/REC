// IMPORTAÇÃO DO MODEL
const agendamentoModels = require("../models/agendamentoModels.js")

const petModels = require("../models/petModels.js")
// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {
  // LOGIN

  // CRUD
  // CREATE
  criar: async (req, res) => {
    try {
      // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
      const { pet_id, servico, data_agendamento } = req.body;

      // PASSA AS INFORMAÇÕES PRO MODEL
      await agendamentoModels.criarAgendamento(pet_id, servico, data_agendamento);

      // REDIRECIONA PARA A PÁGINA DE LISTA DE tutor
      res.redirect("/agendamentos");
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

        const listaAgendamentos = await agendamentoModels.listarAgendamentos()

        res.render("agendamentos/listar", { listaAgendamentos })

    } catch (erro) {
        console.log(erro)
        res.render("erro", { erro, mensagem: "Erro ao listar os agendamentos" })
    }
},

// MOSTRAR A PÁGINA DE CADASTRO
renderizarCadastrar: async (req, res) => {
    try {

        const listaPets = await petModels.listarPets()

        res.render("agendamentos/cadastrar", { listaPets })

    } catch (erro) {
        console.log(erro)
        res.render("erro", {
            erro,
            mensagem: "Erro ao buscar pets"
        })
    }
},

// MOSTRAR A PÁGINA DE EDIÇÃO
renderizarEditar: async (req, res) => {
    try {

        const idDaUrl = req.params.id

        const agendamentoEditado = await agendamentoModels.buscarPorId(idDaUrl)

        res.render("agendamentos/editar", { agendamentoEditado })

    } catch (erro) {
        console.log(erro)
        res.render("erro", { erro, mensagem: "Erro ao buscar agendamento" })
    }
},

// UPDATE
editar: async (req, res) => {
    try {

        const idDaUrl = req.params.id

        const { data_agendamento } = req.body

        await agendamentoModels.atualizarAgendamento(
            idDaUrl, data_agendamento
        )

        res.redirect("/agendamentos")

    } catch (erro) {
        console.log(erro)
        res.render("erro", { erro, mensagem: "Erro ao editar agendamento" })
    }
},

};
