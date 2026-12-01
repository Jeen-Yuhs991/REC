// IMPORTAÇÃO DO MODEL
const tutorModels = require("../models/tutorModels.js");

// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {
  // LOGIN
 
  // CRUD
  // CREATE
  criar: async (req, res) => {
    try {
      // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
      const { nome, cpf, telefone } = req.body;

      // PASSA AS INFORMAÇÕES PRO MODEL
      await tutorModels.criarTutor(nome, cpf, telefone);

      // REDIRECIONA PARA A PÁGINA DE LISTA DE tutor
      res.redirect("/tutores");
    } catch (erro) {
      // MOSTRA O ERRO NO TERMINAL
      console.log(erro);
      // RENDERIZA A PÁGINA DE ERRO, MOSTRANDO PRO tutor UMA MENSAGEM
      res.render("erro", { erro, mensagem: "Erro ao criar o tutor" });
    }
  },
  // READ
  listar: async (req, res) => {
    try {
      // executa o model
     const busca = req.query.busca || "";
const listatutores = await tutorModels.listarTutores(busca);
      // renderiza a tela de lista, passando o que o model te mandou
      res.render("tutores/listar", { listatutores });
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao listar os tutores" });
    }
  },

  // DELETE
// DELETE
deletar: async (req, res) => {
    try {

        const idDaUrl = req.params.id

        await tutorModels.deletarTutor(idDaUrl)

        res.redirect("/tutores")

    } catch (erro) {

        // VERIFICA SE EXISTEM PETS VINCULADOS
        if (erro.code === "ER_ROW_IS_REFERENCED_2") {
            return res.send("Não é possível excluir um tutor que possui pets vinculados.")
        }

        console.log(erro)
        res.render("erro", {
            erro,
            mensagem: "Erro ao deletar o tutor"
        })
    }
},
  // EDITAR
  renderizarEditar: async (req, res) => {
    try {
      // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
      const idDaUrl = req.params.id;

      // CHAMA O MODEL, PARA COLETAR AS INFORMAÇÕES DO tutor
      const tutorEditado = await tutorModels.buscarPorId(idDaUrl);

      // RENDERIZA A PÁGINA DE EDITAR, PASSANDO AS INFORMAÇÕES DO tutor
      res.render("tutores/editar", { tutorEditado });
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao buscar o tutor" });
    }
  },
  editar: async (req, res) => {
    try {
      // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
      const idDaUrl = req.params.id;

      // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
      const { nome, cpf, telefone } = req.body;

      // PASSA AS INFORMAÇÕES PRO MODEL
      await tutorModels.atualizarTutor(idDaUrl, nome, cpf, telefone);

      // REDIRECIONA PARA A PÁGINA DE LISTA DE tutor
      res.redirect("/");
    } catch (erro) {
      console.log(erro);
      res.render("erro", { erro, mensagem: "Erro ao editar o tutor" });
    }
  },
};
