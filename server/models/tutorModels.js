// IMPORTANDO AS CONFIGURAÇÕES DO BANCO 
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {


    // CRUD
    // CREATE
    criarTutor: async (nome, cpf, telefone) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = ` INSERT INTO tutores (nome, cpf, telefone)
                      VALUES (?, ?, ?)`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome, cpf, telefone])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.insertId
    },
    // READ
    listarTutores: async (busca = "") => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tutores WHERE nome LIKE ? `

        // EXECUTA O SQL
        const [linhas] = await db.execute(sql, ['%'+busca+'%'])

        // RETORNA PRO CONTROLLER O RESULTADO
        return linhas
    },
    // UPDATE
    atualizarTutor: async (id, nome, cpf, telefone) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL 
        const sql = `UPDATE tutores
                     SET nome = ?, cpf = ?, telefone = ?
                     WHERE id = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome, cpf, telefone, id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },

    // DELETE
    deletarTutor: async (id) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL 
        const sql = `DELETE FROM tutores WHERE id = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },
    // EDITAR
    buscarPorId: async (id) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL 
        const sql = `SELECT * FROM tutores WHERE id = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado[0]
    },
    
}