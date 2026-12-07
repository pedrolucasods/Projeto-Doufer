const { z } = require('zod')
const {
    camposMedidaPadraoFuncionario,
    camposMedidaSobMedidFemininaFuncionario,
    camposMedidaSobMedidaMasculinaFuncionario } = require('./campos/campos_atualizar_medida_funcionario.schema')

const atualizarMedidaFuncionarioSchema = z.discriminatedUnion('tipo_medida',[
    z.object({
        tipo_medida: z.literal("padrao"),
        medidas: z.array(camposMedidaPadraoFuncionario)
    }),

    z.object({
        tipo_medida: z.literal("sob_medida"),
        medidas:z.array(
            z.discriminatedUnion("sexo",[
                camposMedidaSobMedidFemininaFuncionario,
                camposMedidaSobMedidaMasculinaFuncionario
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