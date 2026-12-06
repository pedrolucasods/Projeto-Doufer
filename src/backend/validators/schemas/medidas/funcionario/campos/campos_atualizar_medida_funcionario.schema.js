const { z } = require('zod')

const camposMedidaPadraoFuncionario = z.object({
    medida_id:z.int({error:"Medida Inválida!"}).positive({error:"Medida Inválida!"}),
    funcionario_id: z.int({error:"Funcionario Inválido!"}).positive({error:"Funcionario Inválido!"}),
    sexo: z.enum(["masculino","feminino"],{error:"Sexo Inválido!"}),
    tamanho: z.enum(['','P','PP','M','G','GG','EXG','SEGUIR MEDIDA'],{error:"Tamanho Inválido!"}),
    ajuste: z.string().nullable()
})


const camposMedidaSobMedidaMasculinaFuncionario = z.object({
    medida_id:z.int({error:"Medida Inválida!"}).positive({error:"Medida Inválida!"}),
    funcionario_id: z.int({error:"Funcionario Inválido!"}).positive({error:"Funcionario Inválido!"}),
    sexo:z.literal("masculino"),
    ombro:z.string({error:"Medida de Ombro Inválida!"}),
    circunferencia_torax:z.string({error:"Medida de circunferencia do torax Inválida!"}),
    circunferencia_abdomen:z.string({error:"Medida de circunferencia do abdomen Inválida!"}),
    costa:z.string({error:"Medida de costa Inválida!"}),
    comprimento_manga:z.string({error:"Medida de comprimento da manga Inválida!"}),
    largura_punho:z.string({error:"Medida de largura punho Inválida!"}),
    largura_manga:z.string({error:"Medida de largura da manga Inválida!"}),
    comprimento_corpo:z.string({error:"Medida de comprimento corpo Inválida!"})
})

const camposMedidaSobMedidFemininaFuncionario = z.object({
    medida_id:z.int({error:"Medida Inválida!"}).positive({error:"Medida Inválida!"}),
    funcionario_id: z.int({error:"Funcionario Inválido!"}).positive({error:"Funcionario Inválido!"}),
    sexo:z.literal("feminino"),
    busto:z.string({error:"Medida de busto Inválida!"}),
    cintura:z.string({error:"Medida de cintura Inválida!"}),
    quadril:z.string({error:"Medida de quadril Inválida!"}),
    comprimento:z.string({error:"Medida de comprimento Inválida!"}),
    ombro:z.string({error:"Medida de ombro Inválida!"}),
    costas:z.string({error:"Medida de costas Inválida!"}),
    comprimento_da_manga:z.string({error:"Medida de comprimento da manga Inválida!"}),
    largura_da_manga:z.string({error:"Medida de largura da manga Inválida!"})
})

module.exports = { 
    camposMedidaPadraoFuncionario,
    camposMedidaSobMedidaMasculinaFuncionario,
    camposMedidaSobMedidFemininaFuncionario
}