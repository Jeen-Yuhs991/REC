// IMPORTAÇÃO DO MODEL
const usuarioModels = require("../models/usuarioModels.js")

// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {
    // LOGIN
    login: async (req, res) => {
        try {
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { email, senha } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            const usuarioLogado = await usuarioModels.login(email, senha)

            // SE NÃO TIVER USUÁRIO, RETORNA A PÁGINA DE ERRO
            if (!usuarioLogado) {
                return res.render("erro", { erro: null, mensagem: "Credenciais inválidas" })
            }

            // GUARDA O USUÁRIO NA SESSÃO
            req.session.usuario = usuarioLogado

            // SALVA A SESSÃO
            req.session.save((erro) => {
                if (erro) {
                    return res.render("erro", { erro, mensagem: "Erro ao criar sessão" })
                }

                return res.redirect("/")
            })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao logar" })
        }
    },

    // CRUD
    // CREATE
    criar: async (req, res) => {
        try {
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { nome, email, senha, perfil } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await usuarioModels.criarUsuario(nome, email, senha, perfil)

            // REDIRECIONA PARA A PÁGINA DE LISTA
            res.redirect("/usuarios")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao criar o usuário" })
        }
    },

    // READ
    listar: async (req, res) => {
        try {
            // EXECUTA O MODEL
            const listaUsuarios = await usuarioModels.listarUsuarios()

            // RENDERIZA A TELA DE LISTA
            res.render("usuarios/listar", { listaUsuarios })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao listar os usuários" })
        }
    },

    // UPDATE
    atualizar: (req, res) => {
        usuarioModels.atualizarUsuario()
        res.send("ATUALIZEI UM USUÁRIO")
    },

    // DELETE
    deletar: async (req, res) => {
        try {
            // PEGA O ID DA URL
            const idDaUrl = req.params.id

            // MANDA PRO MODEL
            await usuarioModels.deletarUsuario(idDaUrl)

            // REDIRECIONA PRA LISTA
            res.redirect("/usuarios")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao deletar o usuário" })
        }
    },

    // EDITAR
    renderizarEditar: async (req, res) => {
        try {
            // PEGA O ID DA URL
            const idDaUrl = req.params.id

            // CHAMA O MODEL
            const usuarioEditado = await usuarioModels.buscarPorId(idDaUrl)

            // RENDERIZA A PÁGINA DE EDITAR
            res.render("usuarios/editar", { usuarioEditado })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao buscar o usuário" })
        }
    },

    editar: async (req, res) => {
        try {
            // PEGA O ID DA URL
            const idDaUrl = req.params.id

            // COLETA AS INFORMAÇÕES DO BODY
            const { nome, email, senha, perfil } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await usuarioModels.atualizarUsuario(idDaUrl, nome, email, senha, perfil)

            // REDIRECIONA PARA A LISTA
            res.redirect("/usuarios")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao editar o usuário" })
        }
    }
}