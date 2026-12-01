// IMPORTANDO AS CONFIGURAÇÕES DO BANCO
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {

    // LOGIN
    login: async (email, senha) => {

        const sql = `SELECT * FROM usuarios
                     WHERE email = ? AND senha = ?`

        const [resultado] = await db.execute(sql, [email, senha])

        return resultado[0] || null
    },

}