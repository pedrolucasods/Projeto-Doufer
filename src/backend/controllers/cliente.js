class ClienteController{
    
    constructor(clienteService,cadastroClienteSchema,atualizarClienteSchema){
        this.clienteService = clienteService
        this.cadastroClienteSchema = cadastroClienteSchema
        this.atualizarClienteSchema = atualizarClienteSchema
    }
    // listar clientes
    async listar(req,res){
        try {
            const clientes = await this.clienteService.listar_todos()
            return res.render('cliente',
                {
                    stylesheet:'stylecliente.css',
                    script:'scriptcliente.js',
                    layout:'main.handlebars',
                    clientes,
                    error:req.query.error || null,
                    msg: req.query.msg || null
                })
        } catch (error) {
            return res.status(error.statusCode || 500).send(`Erro ao listar os clientes: ${error}`)
        }
    }

    // cadastrar cliente
    async cadastrar(req,res){
        try {
            const Dados =  req.body
            const validar_dados = this.cadastroClienteSchema.safeParse(Dados)
            if(!validar_dados.success){
                return res.status(400).json({
                    mensagens: validar_dados.error.issues.map(
                        erro => erro.message
                    )
                })
            }
            await this.clienteService.cadastrar(Dados)
            return res.json({
                "msg":"Cliente cadastrado!"
            }) 
        
        } catch (error) {
            return res.status(error.statusCode || 500).json({"erro":`${error.message}`})
        }
    }

    // editar cliente
    async editar(req,res){
        try {
            let Dados = req.body
            Dados.cliente_id = req.params.id
            const validar_dados = this.atualizarClienteSchema.safeParse(Dados)
            if(!validar_dados.success){
                return res.status(400).json({
                    mensagens: validar_dados.error.issues.map(
                        erro=>erro.message
                    )
                })
            }
            
            await this.clienteService.editar(Dados)
            return res.json({
                "msg":"Cliente editado!"
            }) 
        } catch (error) {
            return res.status(error.statusCode || 500).json({"erro":`${error.message}`})
        }
    }

    //deletar cliente
    async deletar(req,res){
        try {
            const idcliente = req.params.id
            await this.clienteService.deletar(idcliente)
            return res.json({
                "msg":"Cliente deletado!"
            }) 
        } catch (error) {
            return res.status(error.statusCode || 500).json({"erro":`${error.message}`})
        }
    }

    
    
// formulario cadastrar cliente
    formulario_cadastrar(req,res){
        try {
            return res.render('addcliente',
                {
                    stylesheet: 'addcliente.css',
                    script:'addcliente.js',
                    error:req.query.error || null,
                    msg: req.query.msg || null
                })
        } catch (error) {
            return res.status(error.statusCode || 500).send(`Erro ao carregar o formulario de cadastro: ${error}`)
        }
    }

    // formulario editar cliente
    async formulario_editar(req,res){
        try {
            let clienteId = req.params.id
            const cliente = await this.clienteService.buscarCliente(clienteId)
            return res.render('editarcliente',
                {
                    stylesheet:'editarcliente.css',
                    script:'editarcliente.js',
                    cliente,
                    error:req.query.error || null,
                    msg: req.query.msg || null
                })
        } catch (error) {
            return res.status(error.statusCode || 500).send(`Erro ao carregar ao editar cliente: ${error}`)
        }
    }

    // Detalhes Cliente
    async detalhes(req,res){
        try {
            const cliente = await this.clienteService.detalhes(req.params.id)
            return res.render('detalhesCliente',{
                stylesheet:'detalhesCliente.css',
                script:'detalhesCliente.js',
                cliente,
                error:req.query.error || null,
                msg: req.query.msg || null
            })

        } catch (error) {
            return res.status(error.statusCode || 500).json({"erro":`Erro ao carregar os dados do cliente: ${error.message}`})
        }
    }


}

module.exports = ClienteController