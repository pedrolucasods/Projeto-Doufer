class MedidaController{
    constructor(itemPedidoMedidaService,
        clienteMedidaService,
        funcionarioMedidaService,
        cadastroMedidaClienteSchema,
        atualizarMedidaClienteSchema,
        deletarMedidaClienteSchema,
        cadastroMedidaFuncionarioSchema,
        atualizarMedidaFuncionarioSchema,
        deletarMedidaFuncionarioSchema,
        cadastroMedidaItemPedidoSchema,
        atualizarMedidaItemPedidoSchema){

            this.itemPedidoMedidaService = itemPedidoMedidaService
            this.clienteMedidaService = clienteMedidaService
            this.funcionarioMedidaService = funcionarioMedidaService
            this.cadastroMedidaClienteSchema = cadastroMedidaClienteSchema
            this.atualizarMedidaClienteSchema = atualizarMedidaClienteSchema
            this.deletarMedidaClienteSchema = deletarMedidaClienteSchema
            this.cadastroMedidaFuncionarioSchema = cadastroMedidaFuncionarioSchema
            this.atualizarMedidaFuncionarioSchema = atualizarMedidaFuncionarioSchema
            this.deletarMedidaFuncionarioSchema = deletarMedidaFuncionarioSchema
            this.cadastroMedidaItemPedidoSchema = cadastroMedidaItemPedidoSchema
            this.atualizarMedidaItemPedidoSchema = atualizarMedidaItemPedidoSchema
        }

    formulario_cadastro_medidas_cliente_sob_medida_feminina(req,res){
        try {
            return res.render('./medidas/cliente/sob_medida_feminina/form_cadastro_sob_medida_feminina',{
                stylesheet:'./medidas/cliente/sob_medida_feminina/form_cadastro_sob_medida_feminina.css',
                script:'./medidas/cliente/sob_medida_feminina/form_cadastro_sob_medida_feminina.js',
                clienteId:req.params.clienteId,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    formulario_cadastro_medidas_cliente_sob_medida_masculina(req,res){
        try {
            return res.render('./medidas/cliente/sob_medida_masculina/form_cadastro_sob_medida_masculina',{
                stylesheet:'./medidas/cliente/sob_medida_masculina/form_cadastro_sob_medida_masculina.css',
                script:'./medidas/cliente/sob_medida_masculina/form_cadastro_sob_medida_masculina.js',
                clienteId:req.params.clienteId,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    formulario_cadastro_medidas_cliente_padrao(req,res){
        try {
            return res.render('./medidas/cliente/padrao/form_cadastro_padrao',{
                stylesheet:'./medidas/cliente/padrao/form_cadastro_padrao.css',
                script:'./medidas/cliente/padrao/form_cadastro_padrao.js',
                clienteId:req.params.clienteId,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async formulario_atualizar_medidas_cliente_padrao(req,res){
        try {
            const dados = {tipo_medida:"padrao",medida_id:req.params.medidaId}
            const medidas = await this.clienteMedidaService.buscarMedidaPorId(dados)
            return res.render('./medidas/cliente/padrao/form_atualizar_padrao',{
                stylesheet:'./medidas/cliente/padrao/form_atualizar_padrao.css',
                script:'./medidas/cliente/padrao/form_atualizar_padrao.js',
                medidas,
                clienteId:req.params.clienteId,
                medidaId:req.params.medidaId,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async formulario_atualizar_medidas_cliente_sob_medida_feminina(req,res){
        try {
            const dados = {tipo_medida:"sob_medida",medidas:[{sexo:"feminino"}],medida_id:req.params.medidaId}
            const medidas = await this.clienteMedidaService.buscarMedidaPorId(dados)
            return res.render('./medidas/cliente/sob_medida_feminina/form_atualizar_sob_medida_feminina',{
                stylesheet:'./medidas/cliente/sob_medida_feminina/form_atualizar_sob_medida_feminina.css',
                script:'./medidas/cliente/sob_medida_feminina/form_atualizar_sob_medida_feminina.js',
                medidas,
                clienteId:req.params.clienteId,
                medidaId:req.params.medidaId,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async formulario_atualizar_medidas_cliente_sob_medida_masculina(req,res){
        try {
            const dados = {tipo_medida:"sob_medida",medidas:[{sexo:"masculino"}],medida_id:req.params.medidaId}
            const medidas = await this.clienteMedidaService.buscarMedidaPorId(dados)
            return res.render('./medidas/cliente/sob_medida_masculina/form_atualizar_sob_medida_masculina',{
                stylesheet:'./medidas/cliente/sob_medida_masculina/form_atualizar_sob_medida_masculina.css',
                script:'./medidas/cliente/sob_medida_masculina/form_atualizar_sob_medida_masculina.js',
                medidas,
                clienteId:req.params.clienteId,
                medidaId:req.params.medidaId,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async cadastrar_medida_cliente(req,res){
        try {
            const dados = req.body
            const validar_dados = this.cadastroMedidaClienteSchema.safeParse(dados)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                });
                return res.redirect(303,req.rotaAnterior)
            }
            await this.clienteMedidaService.cadastrar_medidas(dados)
            req.flash('success', 'Medidas cadastradas!')
            return res.redirect(303,`/medidas/clientes/listar/${dados.cliente_id}`)

        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async atualizar_medida_cliente(req,res){
        try {
            const dados = req.body
            const validar_dados = this.atualizarMedidaClienteSchema.safeParse(dados)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                });
                return res.redirect(303,req.rotaAnterior)
            }
            await this.clienteMedidaService.atualizar(dados)
            req.flash('success', 'Medidas atualizadas!')
            return res.redirect(303,`/medidas/clientes/listar/${dados.cliente_id}`)
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async deletar_medida_cliente(req,res){
        try {
            const dados = req.body
            const validar_dados = this.deletarMedidaClienteSchema.safeParse(dados)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                });
                return res.redirect(303,req.rotaAnterior)
            }
            await this.clienteMedidaService.deletar(dados)
            req.flash('success', 'Medida deletada com sucesso!')
            return res.redirect(303,`/medidas/clientes/listar/${dados.cliente_id}`)
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async listar_medidas_cliente(req,res){
        try {
            const clienteId = req.params.id
            const medidas_cliente = await this.clienteMedidaService.buscar_medidas_cliente(clienteId)
            return res.render("./medidas/cliente/medidas",{
                stylesheet:'./medidas/cliente/medidas.css',
                script:'./medidas/cliente/medidas.js',
                ...medidas_cliente,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async listar_medidas_item_pedido_padrao(req,res){
        try {
            const dados = {tipo_medida:"padrao",item_id:req.params.id}
            const medidas = await this.itemPedidoMedidaService.listar_medidas_item_pedido(dados)
            return res.render('./medidas/item_pedido/padrao/listar_padrao',{
                stylesheet:'./medidas/item_pedido/padrao/listar_padrao.css',
                script:'./medidas/item_pedido/padrao/listar_padrao.js',
                ...medidas,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async listar_medidas_item_pedido_sob_medida_feminina(req,res){
        try {
            const dados = {tipo_medida:"sob_medida",medidas:[{sexo:"feminino"}],item_id:req.params.id}
            const medidas = await this.itemPedidoMedidaService.listar_medidas_item_pedido(dados)
            return res.render('./medidas/item_pedido/sob_medida_feminina/listar_sob_medida_feminina',{
                stylesheet:'./medidas/item_pedido/sob_medida_feminina/listar_sob_medida_feminina.css',
                script:'./medidas/item_pedido/sob_medida_feminina/listar_sob_medida_feminina.js',
                ...medidas,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async listar_medidas_item_pedido_sob_medida_masculina(req,res){
        try {
            const dados = {tipo_medida:"sob_medida",medidas:[{sexo:"masculino"}],item_id:req.params.id}
            const medidas = await this.itemPedidoMedidaService.listar_medidas_item_pedido(dados)
            // return res.send(medidas)
            return res.render('./medidas/item_pedido/sob_medida_masculina/listar_sob_medida_masculina',{
                stylesheet:'./medidas/item_pedido/sob_medida_masculina/listar_sob_medida_masculina.css',
                script:'./medidas/item_pedido/sob_medida_masculina/listar_sob_medida_masculina.js',
                ...medidas,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async formulario_cadastro_medidas_padrao_item_pedido(req,res){
        try {
            const item_id = req.params.id
            const dados = await this.itemPedidoMedidaService.dados_formulario_cadastro_medidas_item_pedido(item_id)
            return res.render('./medidas/item_pedido/padrao/form_cadastro_padrao',{
                stylesheet:'./medidas/item_pedido/padrao/form_cadastro_padrao.css',
                script:'./medidas/item_pedido/padrao/form_cadastro_padrao.js',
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

    async formulario_cadastro_medidas_sob_medida_item_pedido_feminina(req,res){
        try {
            const item_id = req.params.id
            const dados = await this.itemPedidoMedidaService.dados_formulario_cadastro_medidas_item_pedido(item_id)
            return res.render('./medidas/item_pedido/sob_medida_feminina/form_cadastro_sob_medida_feminina',{
                stylesheet:'./medidas/item_pedido/sob_medida_feminina/form_cadastro_sob_medida_feminina.css',
                script:'./medidas/item_pedido/sob_medida_feminina/form_cadastro_sob_medida_feminina.js',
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

    async formulario_cadastro_medidas_sob_medida_item_pedido_masculina(req,res){
        try {
            const item_id = req.params.id
            const dados = await this.itemPedidoMedidaService.dados_formulario_cadastro_medidas_item_pedido(item_id)
            return res.render('./medidas/item_pedido/sob_medida_masculina/form_cadastro_sob_medida_masculina',{
                stylesheet:'./medidas/item_pedido/sob_medida_masculina/form_cadastro_sob_medida_masculina.css',
                script:'./medidas/item_pedido/sob_medida_masculina/form_cadastro_sob_medida_masculina.js',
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

    async formulario_atualizar_medidas_sob_medida_masculina_item_pedido(req,res){
        try {
            const dados = {tipo_medida:'sob_medida',medidas:[{sexo:'masculino'}],medida_id:req.params.id}
            const medidas = await this.itemPedidoMedidaService.dados_formulario_atualizar(dados)
            return res.render('./medidas/item_pedido/sob_medida_masculina/form_atualizar_sob_medida_masculina',{
                stylesheet:'./medidas/item_pedido/sob_medida_masculina/form_atualizar_sob_medida_masculina.css',
                script:'./medidas/item_pedido/sob_medida_masculina/form_atualizar_sob_medida_masculina.js',
                ...medidas,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }
    async formulario_atualizar_medidas_sob_medida_feminina_item_pedido(req,res){
        try {
            const dados = {tipo_medida:'sob_medida',medidas:[{sexo:'feminino'}],medida_id:req.params.id}
            const medidas = await this.itemPedidoMedidaService.dados_formulario_atualizar(dados)
            return res.render('./medidas/item_pedido/sob_medida_feminina/form_atualizar_sob_medida_feminina',{
                stylesheet:'./medidas/item_pedido/sob_medida_feminina/form_atualizar_sob_medida_feminina.css',
                script:'./medidas/item_pedido/sob_medida_feminina/form_atualizar_sob_medida_feminina.js',
                ...medidas,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }
    async formulario_atualizar_medidas_padrao_item_pedido(req,res){
        try {
            const dados = {tipo_medida:'padrao',medida_id:req.params.id}
            const medidas = await this.itemPedidoMedidaService.dados_formulario_atualizar(dados)
            return res.send(medidas)
            return res.render('./medidas/item_pedido/padrao/form_atualizar_padrao',{
                stylesheet:'./medidas/item_pedido/padrao/form_atualizar_padrao.css',
                script:'./medidas/item_pedido/padrao/form_atualizar_padrao.js',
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

    async cadastrar_medida_itemPedido(req,res){
        try {
            const dados = req.body
            const validar_dados = this.cadastroMedidaItemPedidoSchema.safeParse(dados)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                })
                return res.redirect(303,req.rotaAnterior)
            }
            const sexoRedirect = dados.medidas[0].sexo === 'masculino' ? 'masculina' : 'feminina'
            await this.itemPedidoMedidaService.cadastrar(dados)
            req.flash('success', 'Medidas cadastradas!')
            return res.redirect(303,`/medidas/itens-pedidos/${dados.item_pedido_id}/${dados.tipo_medida === 'padrao' ? 'padrao' : `SobMedida/${sexoRedirect}`}`)
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async atualizar_medida_itemPedido(req,res){
        try {
            const dados = req.body
            const validar_dados = this.atualizarMedidaItemPedidoSchema.safeParse(dados)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                })
                return res.redirect(303,req.rotaAnterior)
            }
            const vinculoMedida = await this.itemPedidoMedidaService.buscar(dados.item_pedido_medida_id)
            const sexoRedirect = dados.medidas[0].sexo === 'masculino' ? 'masculina' : 'feminina'
            await this.itemPedidoMedidaService.atualizar(dados)
            req.flash('success', 'Medidas atualizadas!')
            return res.redirect(303,`/medidas/itens-pedidos/${vinculoMedida.item_pedido_id}/${dados.tipo_medida === 'padrao' ? 'padrao' : `SobMedida/${sexoRedirect}`}`)
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async deletar_medida_itemPedido(req,res){
        try {
            const vinculoId = req.params.vinculoId
            await this.itemPedidoMedidaService.deletar(vinculoId)
            req.flash('success','Medida Deletada')
            return res.redirect(303,req.rotaAnterior)
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async cadastrar_medida_funcionario(req,res){
        try {
            const dados = req.body
            const validar_dados = this.cadastroMedidaFuncionarioSchema.safeParse(dados)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                })
                return res.redirect(303,req.rotaAnterior)
            }
            await this.funcionarioMedidaService.cadastrar(dados)
            req.flash('success', 'Medidas cadastradas!')
            return res.redirect(303,`/medidas/funcionarios/listar/${dados.funcionario_id}`)
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async atualizar_medida_funcionario(req,res){
        try {
            const dados = req.body
            const validar_dados = this.atualizarMedidaFuncionarioSchema.safeParse(dados)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                })
                return res.redirect(303,req.rotaAnterior)
            }
            await this.funcionarioMedidaService.atualizar(dados)
            req.flash('success', 'Medidas atualizadas!')
            return res.redirect(303,`/medidas/funcionarios/listar/${dados.funcionario_id}`)
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async deletar_medida_funcionario(req,res){
        try {
            const dados = req.body
            const validar_dados = this.deletarMedidaFuncionarioSchema.safeParse(dados)
            if(!validar_dados.success){
                res.status(400)
                validar_dados.error.issues.forEach(erro => {
                    req.flash('error',erro.message)
                })
                return res.redirect(303,req.rotaAnterior)
            }
            await this.funcionarioMedidaService.deletar(dados)
            req.flash('success', 'Medida deletada com sucesso!')
            return res.redirect(303,`/medidas/funcionarios/listar/${dados.funcionario_id}`)
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async listar_medidas_funcionario(req,res){
        try {
            const funcionarioId = req.params.id
            const medidas_funcionario = await this.funcionarioMedidaService.buscar_medidas_funcionario(funcionarioId)
            return res.render("./medidas/funcionario/medidas",{
                stylesheet:'./medidas/funcionario/medidas.css',
                script:'./medidas/funcionario/medidas.js',
                ...medidas_funcionario,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    formulario_cadastro_medidas_funcionario_padrao(req,res){
        try {
            return res.render('./medidas/funcionario/padrao/form_cadastro_padrao',{
                stylesheet:'./medidas/funcionario/padrao/form_cadastro_padrao.css',
                script:'./medidas/funcionario/padrao/form_cadastro_padrao.js',
                funcionarioId:req.params.funcionarioId,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    formulario_cadastro_medidas_funcionario_sob_medida_masculina(req,res){
        try {
            return res.render('./medidas/funcionario/sob_medida_masculina/form_cadastro_sob_medida_masculina',{
                stylesheet:'./medidas/funcionario/sob_medida_masculina/form_cadastro_sob_medida_masculina.css',
                script:'./medidas/funcionario/sob_medida_masculina/form_cadastro_sob_medida_masculina.js',
                funcionarioId:req.params.funcionarioId,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    formulario_cadastro_medidas_funcionario_sob_medida_feminina(req,res){
        try {
            return res.render('./medidas/funcionario/sob_medida_feminina/form_cadastro_sob_medida_feminina',{
                stylesheet:'./medidas/funcionario/sob_medida_feminina/form_cadastro_sob_medida_feminina.css',
                script:'./medidas/funcionario/sob_medida_feminina/form_cadastro_sob_medida_feminina.js',
                funcionarioId:req.params.funcionarioId,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async formulario_atualizar_medidas_funcionario_padrao(req,res){
        try {
            const dados = {tipo_medida:"padrao",medida_id:req.params.medidaId}
            const medidas = await this.funcionarioMedidaService.buscarMedidaPorId(dados)
            return res.render('./medidas/funcionario/padrao/form_atualizar_padrao',{
                stylesheet:'./medidas/funcionario/padrao/form_atualizar_padrao.css',
                script:'./medidas/funcionario/padrao/form_atualizar_padrao.js',
                medidas,
                funcionarioId:req.params.funcionarioId,
                medidaId:req.params.medidaId,
                error:req.query.error || null,
                msg:req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async formulario_atualizar_medidas_funcionario_sob_medida_feminina(req,res){
        try {
            const dados = {tipo_medida:"sob_medida",medidas:[{sexo:"feminino"}],medida_id:req.params.medidaId}
            const medidas = await this.funcionarioMedidaService.buscarMedidaPorId(dados)
            return res.render('./medidas/funcionario/sob_medida_feminina/form_atualizar_sob_medida_feminina',{
                stylesheet:'./medidas/funcionario/sob_medida_feminina/form_atualizar_sob_medida_feminina.css',
                script:'./medidas/funcionario/sob_medida_feminina/form_atualizar_sob_medida_feminina.js',
                medidas,
                funcionarioId:req.params.funcionarioId,
                medidaId:req.params.medidaId,
                error:req.query.error || null,
                msg: req.query.msg || null
            })
        } catch (error) {
            res.status(error.statusCode || 500)
            req.flash("error",error.message)
            return res.redirect(303,req.rotaAnterior)
        }
    }

    async formulario_atualizar_medidas_funcionario_sob_medida_masculina(req,res){
        try {
            const dados = {tipo_medida:"sob_medida",medidas:[{sexo:"masculino"}],medida_id:req.params.medidaId}
            const medidas = await this.funcionarioMedidaService.buscarMedidaPorId(dados)
            return res.render('./medidas/funcionario/sob_medida_masculina/form_atualizar_sob_medida_masculina',{
                stylesheet:'./medidas/funcionario/sob_medida_masculina/form_atualizar_sob_medida_masculina.css',
                script:'./medidas/funcionario/sob_medida_masculina/form_atualizar_sob_medida_masculina.js',
                medidas,
                funcionarioId:req.params.funcionarioId,
                medidaId:req.params.medidaId,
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

module.exports = MedidaController