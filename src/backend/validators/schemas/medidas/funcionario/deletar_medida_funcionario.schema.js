const {z} = require('zod')

const deletarMedidaFuncionarioSchema = z.object({
    tipo_medida:z.enum(["padrao","sob_medida"]),
    medida_id: z.int({error:"Medida Inválida!"}).positive({"error":"Medida INválida!"}),
    funcionario_id:z.int({error:"Funcionario Inválido!"}).positive({error:"Funcionario Inválido!"}),
    medidas:z.array(
        z.object({
            sexo: z.enum(["masculino","feminino"],{error:"Sexo Inválido!"}),
        })
    )
})

module.exports = {deletarMedidaFuncionarioSchema}