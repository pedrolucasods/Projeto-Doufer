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
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,'/')
        }
    }

    // cadastrar cliente
    async cadastrar(req,res){
        try {
            const Dados =  req.body
            const validar_dados = this.cadastroClienteSchema.safeParse(Dados)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                });
                return res.redirect(303,'/clientes/cadastro')
            }
            await this.clienteService.cadastrar(Dados)
            req.flash('success', 'Cliente cadastrado!')
            return res.redirect(303,'/clientes')
        
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,'/clientes/cadastro')
        }
    }

    // editar cliente
    async editar(req,res){
        try {
            let Dados = req.body
            Dados.cliente_id = req.params.id
            const validar_dados = this.atualizarClienteSchema.safeParse(Dados)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                });
                return res.redirect(303,`/clientes/editar/${Dados.cliente_id}/`)
            }
            
            await this.clienteService.editar(Dados)
            req.flash('success', 'Cliente atualizado!')
            return res.redirect(303,'/clientes')
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,`/clientes/editar/${req.params.id}/`)
        }
    }

    //deletar cliente
    async deletar(req,res){
        try {
            const idcliente = req.params.id
            await this.clienteService.deletar(idcliente)
            req.flash('success', 'Cliente Deletado!')
            return res.redirect(303,'/clientes')
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,'/clientes')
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
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,'/clientes')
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
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,'/clientes')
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
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,'/clientes')
        }
    }


}

module.exports = ClienteController