const { z } = require('zod')
const { camposMedidaPadrao,
    camposMedidaSobMedidaMasculina,
    camposMedidaSobMedidFeminina } = require('../campos')

const base = z.object({
    funcionario_id:z.int({error:"Cliente Inválido!"}).positive({error:"Cliente Inválido!"})
})
const cadastroMedidaFuncionarioSchema = z.discriminatedUnion('tipo_medida',[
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


module.exports = {cadastroMedidaFuncionarioSchema}