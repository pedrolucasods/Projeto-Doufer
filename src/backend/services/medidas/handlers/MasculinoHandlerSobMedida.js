const {QueryTypes} = require('sequelize')
class MedidaSobMedida {
    constructor(medidaSobMedidaMasculinaModel,clienteService,funcionarioService,sequelize){
        this.medidaSobMedidaMasculinaModel = medidaSobMedidaMasculinaModel
        this.clienteService = clienteService
        this.funcionarioService = funcionarioService
        this.sequelize = sequelize
    }
    async cadastrar(dados) {
        try {
            if (dados.cliente_id) {
                const cliente = await this.clienteService.buscarCliente(dados.cliente_id)
                const medidaExistente = await this.buscarMedidaPorClienteId(dados.cliente_id)
                if(medidaExistente){
                    throw new Error('Este cliente já tem tamanho Sob Medida Registrado!')
                }
                return this.medidaSobMedidaMasculinaModel.create({
                    cliente_id: dados.cliente_id,
                    circunferencia_torax: dados.circunferencia_torax,
                    circunferencia_abdomen:dados.circunferencia_abdomen,
                    largura_punho:dados.largura_punho,
                    ombro:dados.ombro,
                    costa:dados.costa,
                    comprimento_manga:dados.comprimento_da_manga,
                    largura_manga:dados.largura_da_manga,
                    comprimento_corpo:dados.comprimento_corpo
                })
            }else if(dados.funcionario_id){
                const funcioanrio = await this.funcionarioService.buscar_funcionario_pelo_id(dados.funcionario_id)
                const medidaExistente = await this.buscarMedidaPorFuncionarioId(dados.funcionario_id)
                if(medidaExistente){
                    throw new Error('Este funcionario já tem tamanho Sob Medida Registrado!')
                }
                return this.medidaSobMedidaMasculinaModel.create({
                    funcionario_id: dados.funcionario_id,
                    circunferencia_torax: dados.circunferencia_torax,
                    circunferencia_abdomen:dados.circunferencia_abdomen,
                    largura_punho:dados.largura_punho,
                    ombro:dados.ombro,
                    costa:dados.costa,
                    comprimento_manga:dados.comprimento_da_manga,
                    largura_manga:dados.largura_da_manga,
                    comprimento_corpo:dados.comprimento_corpo
                })
            }else{
                return this.medidaSobMedidaMasculinaModel.create({
                    item_pedido_medida_id: dados.item_medida_id,
                    circunferencia_torax: dados.circunferencia_torax,
                    circunferencia_abdomen:dados.circunferencia_abdomen,
                    largura_punho:dados.largura_punho,
                    ombro:dados.ombro,
                    costa:dados.costa,
                    comprimento_manga:dados.comprimento_manga,
                    largura_manga:dados.largura_manga,
                    comprimento_corpo:dados.comprimento_corpo
                },{transaction:dados.transacao})
            }
        } catch (error) {
            throw new Error(`${error.message}`)
        }

    }

    async atualizar(dados){
        try {
            if(dados.cliente_id){
                const buscaMedida = await this.buscarMedidaPorId(dados.medida_id)
                if(!buscaMedida){
                    throw new Error('Medida não encontrada!')
                }
                return buscaMedida.update({
                    circunferencia_torax: dados.circunferencia_torax,
                    circunferencia_abdomen:dados.circunferencia_abdomen,
                    largura_punho:dados.largura_punho,
                    ombro:dados.ombro,
                    costa:dados.costa,
                    comprimento_manga:dados.comprimento_manga,
                    largura_manga:dados.largura_manga,
                    comprimento_corpo:dados.comprimento_corpo
                })
            }else if(dados.funcionario_id){
                const buscaMedida = await this.buscarMedidaPorId(dados.medida_id)
                if(!buscaMedida || !buscaMedida.funcionario_id || buscaMedida.funcionario_id!= dados.funcionario_id){
                    throw new Error('Medida não encontrada!')
                }
                return buscaMedida.update({
                    circunferencia_torax: dados.circunferencia_torax,
                    circunferencia_abdomen:dados.circunferencia_abdomen,
                    largura_punho:dados.largura_punho,
                    ombro:dados.ombro,
                    costa:dados.costa,
                    comprimento_manga:dados.comprimento_manga,
                    largura_manga:dados.largura_manga,
                    comprimento_corpo:dados.comprimento_corpo
                })
            }
            else if(dados.item_medida_id){
                const buscaMedida = await this.buscarPorItemPedidoMedidaIdEMedidaId(dados.medida_id,dados.item_medida_id)
                if(!buscaMedida){
                    throw new Error('Medida não encontrada!')
                }
                return buscaMedida.update({
                    circunferencia_torax: dados.circunferencia_torax,
                    circunferencia_abdomen:dados.circunferencia_abdomen,
                    largura_punho:dados.largura_punho,
                    ombro:dados.ombro,
                    costa:dados.costa,
                    comprimento_manga:dados.comprimento_manga,
                    largura_manga:dados.largura_manga,
                    comprimento_corpo:dados.comprimento_corpo
                },{transaction:dados.transacao})
            }
            
            
        } catch (error) {
            throw new Error(`${error.message}`)
        }
    }

    async deletar(dados){
        try {
            const buscaMedida = await this.buscarMedidaPorId(dados.medida_id)
            if(!buscaMedida){
                throw new Error('Medida não encontrada!')
            }
            if(dados.cliente_id){
                if(!buscaMedida.cliente_id || buscaMedida.cliente_id != dados.cliente_id){
                    throw new Error('Medida não encontrada!')
                }
            }else if(dados.funcionario_id){
                if(!buscaMedida.funcionario_id || buscaMedida.funcionario_id != dados.funcionario_id){
                    throw new Error('Medida não encontrada!')
                }
            }else if(dados.item_pedido_medida_id){
                if(!buscaMedida.item_pedido_medida_id || buscaMedida.item_pedido_medida_id != dados.item_pedido_medida_id){
                    throw new Error('Medida não encontrada!')
                }
            }
            return await buscaMedida.destroy()
        } catch (error) {
            throw new Error(`${error.message}`)
        }
    }

    buscarMedidaPorClienteId(id) {
        return this.medidaSobMedidaMasculinaModel.findOne({ where: { cliente_id: id } })
    }

    buscarMedidaPorFuncionarioId(funcionario_id){
        return this.medidaSobMedidaMasculinaModel.findOne({where:{funcionario_id:funcionario_id}})
    }

    buscarPorItemPedidoMedidaIdEMedidaId(id,itemMedidaId){
        return this.medidaSobMedidaMasculinaModel.findOne({where:{id:id,item_pedido_medida_id:itemMedidaId}})
    }

    buscarMedidaPorId(id) {
        return this.medidaSobMedidaMasculinaModel.findOne({ where: { id: id } })
    }

    async buscarMedidaPorItemId(id){
        let dados = await this.sequelize.query(`
                SELECT
                    json_group_array(
                        json_object(
                            'id',msmm.id,
                            'quantidade',ipm.quantidade,
                            'ombro',msmm.ombro,
                            'circunferencia_torax',msmm.circunferencia_torax,
                            'circunferencia_abdomen',msmm.circunferencia_abdomen,
                            'costa',msmm.costa,
                            'comprimento_manga',msmm.comprimento_manga,
                            'largura_punho',msmm.largura_punho,
                            'largura_manga',msmm.largura_manga,
                            'comprimento_corpo',msmm.comprimento_corpo,
                            'criacao',json_object(
                                'data',DATE(msmm.createdAt),
                                'hora',strftime('%H:%M', msmm.createdAt, '-4 hours')
                            ),
                            'atualizacao',json_object(
                                'data',DATE(msmm.updatedAt),
                                'hora',strftime('%H:%M', msmm.updatedAt, '-4 hours')
                            )
                        )
                    ) AS medidas
                FROM medida_sob_medida_masculinas msmm
                INNER JOIN item_pedido_medidas ipm ON msmm.item_pedido_medida_id = ipm.id
                INNER JOIN itens_pedidos ip ON ipm.item_pedido_id = ip.id
                WHERE ip.id = :id;
        `,{
            replacements:{id:id},
            type:QueryTypes.SELECT,
            plain:true
        })
        dados = JSON.parse(dados.medidas)
        return dados
    }

    buscarMedidaPorItemPedidoMedidaId(id) {
        return this.medidaSobMedidaMasculinaModel.findOne({ where: { item_pedido_medida_id: id } })
    }

    buscarporMedidaIdEClienteId(medidaSob_id,cliente_id){
        return this.medidaSobMedidaMasculinaModel.findOne({where:{id:medidaSob_id,cliente_id:cliente_id}})
    }

    buscarporMedidaIdEFuncionarioId(medidaSob_id,funcionario_id){
        return this.medidaSobMedidaMasculinaModel.findOne({where:{id:medidaSob_id,funcionario_id:funcionario_id}})
    }
    
}

module.exports = MedidaSobMedida