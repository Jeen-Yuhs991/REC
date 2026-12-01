// IMPORTANDO AS CONFIGURAÇÕES DO BANCO 
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {


    // CRUD
    // CREATE
    criarAgendamento: async (pet_id, servico, data_agendamento) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = ` INSERT INTO pets (pet_id, servico, data_agendamento)
                      VALUES (?, ?, ?)`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [pet_id, servico, data_agendamento])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.insertId
    },
// READ
// READ
listarAgendamentos: async () => {

    const sql = `SELECT agendamentos.*,
                 pets.nome AS pet,
                 pets.especie,
                 pets.raca,
                 tutores.nome AS tutor,
                 tutores.cpf,
                 tutores.telefone

                 FROM agendamentos

                 JOIN pets ON agendamentos.pet_id = pets.id

                 JOIN tutores ON pets.tutor_id = tutores.id

                 ORDER BY data_agendamento ASC`

    const [linhas] = await db.execute(sql)

    return linhas
},

// UPDATE
atualizarAgendamento: async (id, data_agendamento) => {

    const sql = `UPDATE agendamentos
                 SET data_agendamento = ?
                 WHERE id = ?`

    const [resultado] = await db.execute(sql,
        [data_agendamento, id])

    return resultado.affectedRows
},

// BUSCAR POR ID
buscarPorId: async (id) => {

    const sql = `SELECT * FROM agendamentos WHERE id = ?`

    const [resultado] = await db.execute(sql, [id])

    return resultado[0]
},
}