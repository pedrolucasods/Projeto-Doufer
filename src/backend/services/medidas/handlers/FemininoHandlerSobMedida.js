const {QueryTypes} = require('sequelize')
class MedidaSobMedida {
    constructor(medidaSobMedidaFemininaModel,clienteService,funcionarioService,sequelize){
        this.medidaSobMedidaFemininaModel = medidaSobMedidaFemininaModel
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
                return this.medidaSobMedidaFemininaModel.create({
                    cliente_id: dados.cliente_id,
                    busto: dados.busto,
                    cintura:dados.cintura,
                    quadril:dados.quadril,
                    comprimento:dados.comprimento,
                    ombro:dados.ombro,
                    costas:dados.costas,
                    comprimento_da_manga:dados.comprimento_da_manga,
                    largura_da_manga:dados.largura_da_manga
                })
            }else if(dados.funcionario_id){
                const funcionario = await this.funcionarioService.buscar_funcionario_pelo_id(dados.funcionario_id)
                const medidaExistente = await this.buscarMedidaPorFuncionarioId(dados.funcionario_id)
                if(medidaExistente){
                    throw new Error('Este cliente já tem tamanho Sob Medida Registrado!')
                }
                return this.medidaSobMedidaFemininaModel.create({
                    funcionario_id: dados.funcionario_id,
                    busto: dados.busto,
                    cintura:dados.cintura,
                    quadril:dados.quadril,
                    comprimento:dados.comprimento,
                    ombro:dados.ombro,
                    costas:dados.costas,
                    comprimento_da_manga:dados.comprimento_da_manga,
                    largura_da_manga:dados.largura_da_manga
                })
            }else{
                return this.medidaSobMedidaFemininaModel.create({
                    item_pedido_medida_id: dados.item_medida_id,
                    busto: dados.busto,
                    cintura:dados.cintura,
                    quadril:dados.quadril,
                    comprimento:dados.comprimento,
                    ombro:dados.ombro,
                    costas:dados.costas,
                    comprimento_da_manga:dados.comprimento_da_manga,
                    largura_da_manga:dados.largura_da_manga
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
                    busto: dados.busto,
                    cintura:dados.cintura,
                    quadril:dados.quadril,
                    comprimento:dados.comprimento,
                    ombro:dados.ombro,
                    costas:dados.costas,
                    comprimento_da_manga:dados.comprimento_da_manga,
                    largura_da_manga:dados.largura_da_manga
                })
            }else if(dados.funcionario_id){
                const buscaMedida = await this.buscarMedidaPorId(dados.medida_id)
                if(!buscaMedida || !buscaMedida.funcionario_id || buscaMedida.funcionario_id!= dados.funcionario_id){
                    throw new Error('Medida não encontrada!')
                }
                return buscaMedida.update({
                    busto: dados.busto,
                    cintura:dados.cintura,
                    quadril:dados.quadril,
                    comprimento:dados.comprimento,
                    ombro:dados.ombro,
                    costas:dados.costas,
                    comprimento_da_manga:dados.comprimento_da_manga,
                    largura_da_manga:dados.largura_da_manga
                })
            }else if(dados.item_medida_id){
                const buscaMedida = await this.buscarPorItemPedidoMedidaIdEMedidaId(dados.medida_id,dados.item_medida_id)
                if(!buscaMedida){
                    throw new Error('Medida não encontrada!')
                }
                return buscaMedida.update({
                    busto: dados.busto,
                    cintura:dados.cintura,
                    quadril:dados.quadril,
                    comprimento:dados.comprimento,
                    ombro:dados.ombro,
                    costas:dados.costas,
                    comprimento_da_manga:dados.comprimento_da_manga,
                    largura_da_manga:dados.largura_da_manga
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
        return this.medidaSobMedidaFemininaModel.findOne({ where: { cliente_id: id } })
    }

    buscarMedidaPorFuncionarioId(funcionario_id){
        return this.medidaSobMedidaFemininaModel.findOne({where:{funcionario_id:funcionario_id}})
    }

    buscarPorItemPedidoMedidaIdEMedidaId(id,itemMedidaId){
        return this.medidaSobMedidaFemininaModel.findOne({where:{id:id,item_pedido_medida_id:itemMedidaId}})
    }

    buscarMedidaPorId(id) {
        return this.medidaSobMedidaFemininaModel.findOne({ where: { id: id } })
    }

    async buscarMedidaPorItemId(id){
        let dados = await this.sequelize.query(`
                SELECT
                    json_group_array(
                        json_object(
                            'id',msmf.id,
                            'quantidade',ipm.quantidade,
                            'busto',msmf.busto,
                            'cintura',msmf.cintura,
                            'quadril',msmf.quadril,
                            'comprimento',msmf.comprimento,
                            'ombro',msmf.ombro,
                            'costas',msmf.costas,
                            'comprimento_da_manga',msmf.comprimento_da_manga,
                            'largura_da_manga',msmf.largura_da_manga,
                            'criacao',json_object(
                                'data',DATE(msmf.createdAt),
                                'hora',strftime('%H:%M', msmf.createdAt, '-4 hours')
                            ),
                            'atualizacao',json_object(
                                'data',DATE(msmf.updatedAt),
                                'hora',strftime('%H:%M', msmf.updatedAt, '-4 hours')
                            )
                        )
                    ) AS medidas
                FROM medida_sob_medida_femininas msmf
                INNER JOIN item_pedido_medidas ipm ON msmf.item_pedido_medida_id = ipm.id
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
        return this.medidaSobMedidaFemininaModel.findOne({ where: { item_pedido_medida_id: id } })
    }

    buscarporMedidaIdEClienteId(medidaSob_id,cliente_id){
        return this.medidaSobMedidaFemininaModel.findOne({where:{id:medidaSob_id,cliente_id:cliente_id}})
    }

    buscarporMedidaIdEFuncionarioId(medidaSob_id,funcionario_id){
        return this.medidaSobMedidaFemininaModel.findOne({where:{id:medidaSob_id,funcionario_id:funcionario_id}})
    }
    
}

module.exports = MedidaSobMedida