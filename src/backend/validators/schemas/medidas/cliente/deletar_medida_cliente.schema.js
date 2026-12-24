const { z } = require('zod')

const deletarMedidaClienteSchema = z.object({
    tipo_medida: z.enum(["padrao","sob_medida"],{error:"Tipo de Medida Inválido!"}),
    medida_id: z.int({error:"Medida Inválida!"}).positive({error:"Medida Inválida!"}),
    cliente_id: z.int({error:"Cliente Inválido!"}).positive({error:"Cliente Inválido!"}),
    medidas: z.array(
        z.object({
            sexo: z.enum(["masculino","feminino"],{error:"Sexo Inválido!"})
        })
    )
})

module.exports = { deletarMedidaClienteSchema }