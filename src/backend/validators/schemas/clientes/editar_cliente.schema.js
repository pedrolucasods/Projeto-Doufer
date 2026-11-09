const { z } = require('zod')

const atualizarClienteSchema = z.object({
    tipo_cliente: z.enum(['empresa', 'pessoa'], { error: 'Tipo de Cliente Inválido!' }),
    nome: z.string().min(2, 'O nome é obrigatório!').max(100),
    nome_empresa: z.string().min(2,"Nome Inválido! da Empresa!").max(100).optional(),
    telefone: z.string().optional(),
    cpf: z.string().optional()
}).superRefine((data, ctx) => {
    if (data.tipo_cliente === 'empresa' && !data.nome_empresa) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Nome da empresa é obrigatório!',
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

module.exports = { atualizarClienteSchema }