const { z } = require('zod')
const { camposMedidaPadraoCliente,
    camposMedidaSobMedidaMasculinaCliente,
    camposMedidaSobMedidFemininaCliente } = require('./campos_atualizar_medidas_clientes.schema')


const atualizarMedidaClienteSchema = z.discriminatedUnion("tipo_medida",[
    z.object({
        tipo_medida: z.literal("padrao"),
        medidas: z.array(camposMedidaPadraoCliente)
    }),

    z.object({
        tipo_medida: z.literal("sob_medida"),
        medidas: z.array(
            z.discriminatedUnion("sexo",[
                camposMedidaSobMedidaMasculinaCliente,
                camposMedidaSobMedidFemininaCliente
            ])
        )
    })
],{
    errorMap: (issue, ctx) => {
        if(issue.code === z.ZodIssueCode.invalid_union_discriminator){
            return { message: "Tipo de Medida Inválido!"}
        }
        return { message: ctx.defaultError}
    }
})

module.exports = { atualizarMedidaClienteSchema }