const {z} = require('zod')
const {
    camposMedidaPadraoItemPedido,
    camposMedidaSobMedidFemininaItemPedido,
    camposMedidaSobMedidaMasculinaItemPedido } = require('./campos/campos_atualizar_medida_item_pedido.schema')

const base = z.object({
    item_pedido_medida_id:z.int({error:"Vínculo Inválido!"}).positive({error:"Vínculo Inválido!"}),
    quantidade:z.int({error:"Quantidade Inválida!"}).positive({error:"Quantidade Inválida!"}),
    medida_id:z.int({error:"Medida Inválida!"}).positive({error:"Medida Inválida!"}),
})

const atualizarMedidaItemPedidoSchema = z.discriminatedUnion("tipo_medida",[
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

module.exports = {atualizarMedidaItemPedidoSchema}