const {z} = require('zod')
const { camposMedidaPadrao,
    camposMedidaSobMedidaMasculina,
    camposMedidaSobMedidFeminina } = require('../campos')

const base = z.object({
    item_pedido_id:z.int({error:"Item Pedido Inválido!"}).positive({error:"Item Pedido Inválido!"}),
    quantidade:z.int({error:"Quantidade Inválida!"}).positive({error:"Quantidade Inválida!"}),
})

const cadastroMedidaItemPedidoSchema = z.discriminatedUnion("tipo_medida",[
    base.extend({
        tipo_medida:z.literal("padrao"),
        medidas:z.array(camposMedidaPadrao)
    }),

    base.extend({
        tipo_medida:z.literal("sob_medida"),
        medidas:z.array(
            z.discriminatedUnion("sexo",[
                camposMedidaSobMedidFeminina,
                camposMedidaSobMedidaMasculina
            ])
        )
    })
],{
    errorMap: (issue,ctx)=>{
        if(issue.code == z.ZodIssueCode.invalid_union_discriminator){
            return {message:"Tipo de Medida Inválida!"}
        }
        return { messag:ctx.defaultError }
    }
})

module.exports = {cadastroMedidaItemPedidoSchema}