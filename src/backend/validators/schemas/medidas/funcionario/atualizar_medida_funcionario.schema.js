const { z } = require('zod')
const {
    camposMedidaPadrao,
    camposMedidaSobMedidFeminina,
    camposMedidaSobMedidaMasculina } = require('../campos')


const base = z.object({
    funcionario_id:z.int({error:"Cliente Inválido!"}).positive({error:"Cliente Inválido!"}),
    medida_id:z.int({error:"Medida Inválida!"}).positive({error:"Medida Inválida!"})
})

const atualizarMedidaFuncionarioSchema = z.discriminatedUnion('tipo_medida',[
    base.extend({
        tipo_medida: z.literal("padrao"),
        medidas: z.array(camposMedidaPadrao)
    }),

    base.extend({
        tipo_medida: z.literal("sob_medida"),
        medidas:z.array(
            z.discriminatedUnion("sexo",[
                camposMedidaSobMedidFeminina,
                camposMedidaSobMedidaMasculina
            ])
        )
    })
],{
    errorMap: (issue,ctx)=>{
        if(issue.code === z.ZodIssueCode.invalid_union_discriminator){
            return {message:"Tipo de Medida Inválido!"}
        }
        return { message:ctx.defaultError}
    }
})


module.exports = {atualizarMedidaFuncionarioSchema}