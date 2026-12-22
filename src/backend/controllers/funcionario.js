class FuncionarioController{
    constructor(funcionarioService,cadastroFuncionarioSchema,atualizarFuncionarioSchema){
        this.funcionarioService = funcionarioService
        this.cadastroFuncionarioSchema = cadastroFuncionarioSchema
        this.atualizarFuncionarioSchema = atualizarFuncionarioSchema
    }

    async listar(req,res){
        try {
            const cliente_id = req.params.id
            const funcionarios = await this.funcionarioService.listar(cliente_id)
            return res.render('funcionarios',{
                stylesheet:'funcionarios.css',
                script:'funcionarios.js',
                ...funcionarios,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,`/clientes/detalhes/${req.params.id}`)
        }
    }

    async buscar_funcionario(req,res){
        try {
            const funcionario = await this.funcionarioService.buscar_funcionario_pelo_id(req.params.id)
            return res.send(funcionario)
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async formulario_cadastrar_funcionario(req,res){
        try {
            const clienteId = req.params.id
            return res.render('addFuncionario',{
                stylesheet:'addFuncionario.css',
                script:'addFuncionario.js',
                clienteId,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,`/funcionarios/empresa/${req.params.id}`)
        }
    }

    async cadastrar(req,res){
        try {
            const dados = req.body
            dados.telefone = dados.telefone.replace(/\D/g, "")
            const validar_dados = this.cadastroFuncionarioSchema.safeParse(dados)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                });
                return res.redirect(303,`/funcionarios/empresa/${dados.cliente_id}/cadastro`)
            }
            const cadastro = await this.funcionarioService.cadastrar(dados)
            req.flash('success', 'Funcionário cadastrado!')
            return res.redirect(303,`/funcionarios/empresa/${dados.cliente_id}`)
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,`/funcionarios/empresa/${req.body.cliente_id}/cadastro`)
        }
        
    }

    async formulario_atualizar_funcionario(req,res){
        try {
            const funcionario = await this.funcionarioService.buscar_funcionario_pelo_id(req.params.id)
            return res.render('upFuncionario',{
                stylesheet:'upFuncionario.css',
                script:'upFuncionario.js',
                funcionario,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async atualizar(req,res){
        try {
            const dados = req.body
            dados.telefone = dados.telefone.replace(/\D/g, "")
            const cliente_id = dados.cliente_id
            delete dados.cliente_id
            const validar_dados = this.atualizarFuncionarioSchema.safeParse(dados)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                });
                return res.redirect(303,`/funcionarios/${cliente_id}/atualizar/${req.body.funcionario_id}`)
            }
            const atualizar = await this.funcionarioService.atualizar(dados)
            req.flash('success', 'Funcionário cadastrado!')
            return res.redirect(303,`/funcionarios/empresa/${cliente_id}`)
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,`/funcionarios/${req.body.client_id}/atualizar/${req.body.funcionario_id}`)
            
        }
    }

    async deletar(req,res){
        try {
            const deletarFuncionario = await this.funcionarioService.deletar(req.params.id)
            req.flash('success', 'Funcionário deletado!')
            return res.redirect(303,req.rotaAnterior)
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }
}

module.exports = FuncionarioController