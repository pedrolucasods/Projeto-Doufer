class PedidoController{
    constructor(pedidoService,clienteService,cadastroPedidoSchema,editarPedidoSchema,formCadastroTipoClienteSchema){
        this.pedidoService = pedidoService
        this.clienteService = clienteService
        this.cadastroPedidoSchema = cadastroPedidoSchema
        this.editarPedidoSchema = editarPedidoSchema
        this.formCadastroTipoClienteSchema = formCadastroTipoClienteSchema
    }
    // listar Pedidos
    async pedidos(req,res){
        try {
            // Carrega pedidos mais recentes primeiro
            const pedidosFormatados = await this.pedidoService.listarTodos()
            return res.render('pedido', {
                stylesheet: 'stylepedido.css',
                script: 'scriptpedido.js',
                layout: 'main.handlebars',
                pedidos: pedidosFormatados,
                error:req.query.error || null,
                msg: req.query.msg || null
                
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,'/')
        }
    }

    // formulario cadastrar pedido
    async formCadastrarPedido(req,res){
        try {
            let tipoCliente = req.query.tipo
            const validar_dados = this.formCadastroTipoClienteSchema.safeParse(tipoCliente)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                });
                return res.redirect(303,'/pedidos')
            }
            let clientes = await this.clienteService.listarClientesPorTipo(tipoCliente)
            return res.render('addpedido',{
                stylesheet:'styleaddpedido.css', 
                script:'addpedido.js', 
                layout:'main.handlebars', 
                clientes,
                tipoCliente,
                error:req.query.error || null,
                msg: req.query.msg || null})

        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,'/pedidos')
        }
    }

    // cadastrar pedido
    async cadastrarPedido(req,res){
        try {
            const pedidoBody = req.body
            const validar_dados = this.cadastroPedidoSchema.safeParse(pedidoBody)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                });
                return res.redirect(303,`/pedidos/cadastrarPedido?tipo=${pedidoBody.tipo_cliente}`)
            }
            let pedido = await this.pedidoService.cadastrar(req.body)
            req.flash('success', 'Pedido cadastrado!')
            return res.redirect(303,'/pedidos')
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,`/pedidos/cadastrarPedido?tipo=${req.body.tipo_cliente}`)
        }
    }

    //formulario editar pedido
    async formEditarPedido(req,res){
        try {
            const dados = await this.pedidoService.editar_pedido_dados(req.params.id)
            return res.render('editarPedido', {
                stylesheet: 'editarPedido.css',
                script: 'editarpedido.js',
                dados,
                error: req.query.error || null,
                msg: req.query.msg || null
            })

        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,'/pedidos')
        }
    }

    // editar pedido
    async editarPedido(req,res){
        try {
            const pedidoBody = req.body
            const pedidoId = req.params.id
            const validar_dados = this.editarPedidoSchema.safeParse(pedidoBody)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                });
                return res.redirect(303,`/pedidos/editar/${pedidoId}`)
            }
            let pedido = await this.pedidoService.editarPedido(pedidoBody,pedidoId)
            req.flash('success', 'Pedido editado!')
            return res.redirect(303,'/pedidos')
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,`/pedidos/editar/${req.params.id}`)
        }
    }

    async deletarPedido(req,res){
        try {
            const PedidoId = req.params.id
            await this.pedidoService.deletar(PedidoId)
            req.flash('success', 'Pedido deletado!')
            return res.redirect(303,'/pedidos')
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,`/pedidos`)
        }
    }

    async pedidosCliente(req,res){
        try {
            const pedidos = await this.pedidoService.pedidosCliente(req.params.id)
            return res.render('pedidos-cliente',{
                script:'pedidos-cliente.js',
                stylesheet:'pedidos-cliente.css',
                dados: pedidos
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,`/clientes/detalhes/${req.params.id}`)
        }
    }

    async detalhesPedido(req,res){
        try {
            const dados = await this.pedidoService.detalhes(req.params.id)
            return res.render('detalhes-pedido', {
                script:'detalhes-pedido.js',
                stylesheet:'detalhes-pedido.css',
                dados
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,`/pedidos`)
        }
    }
}

module.exports = PedidoController