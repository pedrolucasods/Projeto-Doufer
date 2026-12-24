const { z } = require('zod')

const cadastroClienteSchema = z.object({
    tipo_cliente: z.enum(['empresa', 'pessoa'], { error: 'Tipo de Cliente Inválido!' }),
    nome: z.string().min(2, {error:'O nome é obrigatório!'}).max(100,{error:"Nome do cliente está muito grande!"}).nullable(),
    nome_empresa: z.string().max(100,{error:"O nome da empresa está muito grande!"}).optional().refine(valor=> !valor || valor.length>=2,{error:"Nome da Empresa é Muito Pequeno"}),
    telefone: z.string().optional(),
    cpf: z.string().optional()
}).superRefine((data, ctx) => {
    if (data.tipo_cliente === 'empresa' && !data.nome_empresa) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Nome da empresa Inválido!',
            path: ['nome_empresa']
        })
    }

    if (data.tipo_cliente === 'pessoa' && !data.nome) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Nome do cliente Inválido!',
            path: ['nome']
        })
    }
})

module.exports = { cadastroClienteSchema }