class ItemPedido{
    constructor(itemPedidoService){
        this.itemPedidoService = itemPedidoService
    }
    async detalhes(req,res){
        try {
            const dados = await this.itemPedidoService.detalhes(req.params.id)
            return res.render('detalhes-item-pedido',
                {
                    stylesheet:'detalhes-item-pedido.css',
                    script:'detalhes-item-pedido.js',
                    ...dados,
                    error:req.query.error || null,
                    msg: req.query.msg || null
                })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }
}

module.exports = ItemPedido