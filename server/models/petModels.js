// IMPORTANDO AS CONFIGURAÇÕES DO BANCO 
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {


    // CRUD
    // CREATE
    criarPet: async (nome, especie, raca, tutor_id) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = ` INSERT INTO pets (nome, especie, raca, tutor_id)
                      VALUES (?, ?, ?, ?)`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome, especie, raca, tutor_id])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.insertId
    },
// READ
listarPets: async () => {

    // VARIÁVEL PRA GUARDAR O COMANDO SQL
    const sql = `SELECT pets.*, tutores.nome AS tutor
                 FROM pets
                 JOIN tutores ON pets.tutor_id = tutores.id`

    // EXECUTA O SQL
    const [linhas] = await db.execute(sql)

    // RETORNA PRO CONTROLLER O RESULTADO
    return linhas
},
}