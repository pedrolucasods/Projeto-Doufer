const { z } = require('zod')

const itensSchema = z.object({
    produto: z.string({error:"Informe o nome do produto!"}),
    cor: z.string().optional(),
    tecido: z.string(),
    tamanho:z.string(),
    detalhes: z.string().optional(),
    quantidade: z.int().positive(),
    modelo: z.string(),
    precounit: z.float32().positive(),
    complemento: z.string().optional(),
})

const cadastroPedidoSchema = z.object({
    clienteId: z.int(),
    data: z.coerce.date(),
    itens: z.array(itensSchema).min(1, {error:"É necessário ao menos 1 item no pedido!"}),
    tipo_cliente: z.enum(["pessoa","empresa"])

})

module.exports = { cadastroPedidoSchema }