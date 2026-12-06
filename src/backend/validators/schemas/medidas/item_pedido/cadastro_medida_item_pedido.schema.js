const {z} = require('zod')
const {
    camposMedidaPadraoItemPedido,
    camposMedidaSobMedidFemininaItemPedido,
    camposMedidaSobMedidaMasculinaItemPedido } = require('./campos/campos_cadastro_medida_item_pedido.schema')

const base = z.object({
    item_pedido_id:z.int({error:"Item Pedido Inválido!"}).positive({error:"Item Pedido Inválido!"}),
    quantidade:z.int({error:"Quantidade Inválida!"}).positive({error:"Quantidade Inválida!"}),
})

const cadastroMedidaItemPedidoSchema = z.discriminatedUnion("tipo_medida",[
    base.extend({
        tipo_medida:z.literal("padrao"),
        medidas:z.array(camposMedidaPadraoItemPedido)
    }),

    base.extend({
        tipo_medida:z.literal("sob_medida"),
        medidas:z.array(
            z.discriminatedUnion("sexo",[
                camposMedidaSobMedidFemininaItemPedido,
                camposMedidaSobMedidaMasculinaItemPedido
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