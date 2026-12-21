const { z } = require('zod')

const itemSchema = z.object({
    id: z.coerce.number().int().positive({ error: 'Item inválido!' }),
    produto: z.string().min(1, { error: 'Informe o nome do produto!' }),
    cor: z.string().nullish(),
    tecido: z.string().nullish(),
    tamanho: z.string().nullish(),
    detalhes: z.string().nullish(),
    quantidade: z.coerce.number().int().positive({ error: 'Quantidade inválida!' }),
    modelo: z.string().nullish(),
    precounit: z.coerce.number().positive({ error: 'Preço unitário inválido!' }),
    complemento: z.string().nullish(),
    total: z.coerce.number().positive({ error: 'Total do item inválido!' }),
    isNovo: z.boolean()
})

const editarPedidoSchema = z.object({
    clienteId: z.coerce.number().int().positive({ error: 'Cliente inválido!' }),
    data: z.coerce.date({ error: 'Data do pedido inválida!' }),
    itensatuais: z.array(itemSchema),
    novoItem: z.array(itemSchema),
    itens: z.array(itemSchema).min(1, { error: 'É necessário ao menos 1 item no pedido!' }),
    ItensExcluir: z.array(z.object({
        id: z.coerce.number().int().positive({ error: 'Item inválido!' })
    }))
})

module.exports = { editarPedidoSchema }
