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
            return res.status(error.statusCode || 500).send(`Erro ao trazer ao exibir os pedidos: ${error}`)
        }
    }

    // formulario cadastrar pedido
    async formCadastrarPedido(req,res){
        try {
            let tipoCliente = req.query.tipo
            const validar_dados = this.formCadastroTipoClienteSchema.safeParse(tipoCliente)
            if(!validar_dados.success){
                return res.status(400).json({
                    mensagens: validar_dados.error.issues.map(
                        erro => erro.message
                    )
                })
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
            return res.status(error.statusCode || 500).json({"erro":`${error}`})
        }
    }

    // cadastrar pedido
    async cadastrarPedido(req,res){
        try {
            const pedidoBody = req.body
            const validar_dados = this.cadastroPedidoSchema.safeParse(pedidoBody)
            if(!validar_dados.success){
                return res.status(400).json({
                    mensagens: validar_dados.error.issues.map(
                        erro => erro.message
                    )
                })
            }
            let pedido = await this.pedidoService.cadastrar(req.body)
                return res.json({
                "msg":"Pedido Adicionado!"
            }) 
        } catch (error) {
            return res.status(error.statusCode || 500).json({"erro":`${error.message}`})
        }
    }

    //formulario editar pedido
    async formEditarPedido(req,res){
        try {
            const dados = await this.pedidoService.editar_pedido_dados(req.params.id)
            const returnUrl = req.params.clienteId
                ? `/pedidos/PedidosCliente/${req.params.clienteId}`
                : '/pedidos'

            return res.render('editarPedido', {
                stylesheet: 'editarPedido.css',
                script: 'editarpedido.js',
                dados,
                returnUrl,
                error: req.query.error || null,
                msg: req.query.msg || null
            })

        } catch (error) {
            return res.status(error.statusCode || 500).send(`Erro ao editar pedido: ${error}`)
        }
    }

    // editar pedido
    async editarPedido(req,res){
        try {
            if (req.body) {
                let pedido = await this.pedidoService.editarPedido(req.body,req.params.id)
                return res.json({
                    'msg':'Pedido editado!'
                })
            }
        } catch (error) {
            return res.status(error.statusCode || 500).json({'Erro':`${error}`})
        }
    }

    async deletarPedido(req,res){
        try {
            const PedidoId = req.params.id
            await this.pedidoService.deletar(PedidoId)
            return res.json({
                "msg":"Pedido Deletado!"
            }) 
        } catch (error) {
            console.log(error)
            return res.status(error.statusCode || 500).json({"erro":`${error.message}`})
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
            return res.status(error.statusCode || 500).send(`Erro ao listar os pedidos do cliente: ${error}`)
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
            return res.status(error.statusCode || 500).send(`Erro ao exibir os detalhes do pedido!: ${error}`)
        }
    }
}

module.exports = PedidoController