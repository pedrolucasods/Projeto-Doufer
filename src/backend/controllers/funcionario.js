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
            return res.redirect(`/clientes?error=${error.message}`)
        }
    }

    async buscar_funcionario(req,res){
        try {
            const funcionario = await this.funcionarioService.buscar_funcionario_pelo_id(req.params.id)
            if(!funcionario){
                throw new Error("Funcionario Não Encontrado!")
            }
            return res.send(funcionario)
        } catch (error) {
            return res.redirect(`/funcionarios?error=${error.message}`)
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
            return res.status(error.statusCode || 500).json({"erro":`${error.message}`})
        }
    }

    async cadastrar(req,res){
        try {
            const dados = req.body
            dados.telefone = dados.telefone.replace(/\D/g, "")
            const validar_dados = this.cadastroFuncionarioSchema.safeParse(dados)
            if(!validar_dados.success){
                return res.status(400).json({
                    mensagens: validar_dados.error.issues.map(
                        erro=> erro.message
                    )
                })
            }
            const cadastro = await this.funcionarioService.cadastrar(dados)
            return res.json({
                "msg":`Funcionario Cadastrado Com Sucesso!`
            })
        } catch (error) {
            return res.status(error.statusCode || 500).json({"erro":`${error.message}`})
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
            return res.status(error.statusCode || 500).json({"erro":`${error.message}`})
        }
    }

    async atualizar(req,res){
        try {
            const dados = req.body
            const validar_dados = this.atualizarFuncionarioSchema.safeParse(dados)
            if(!validar_dados.success){
                return res.status(400).json({
                    mensagens: validar_dados.error.issues.map(
                        erro => erro.message
                    )
                })
            }
            const atualizar = await this.funcionarioService.atualizar(dados)
            return res.json({
                "msg":`${atualizar.nome} foi Atualizado!`
            })
        } catch (error) {
            return res.status(error.statusCode || 500).json({"erro":`${error.message}`})
        }
    }

    async deletar(req,res){
        try {
            const deletar = await this.funcionarioService.deletar(req.params.id)
            return res.json({"msg":"Funcionario Deletado!"})
        } catch (error) {
            return res.redirect(`/funcionarios?error=${error.message}`)
        }
    }
}

module.exports = FuncionarioController