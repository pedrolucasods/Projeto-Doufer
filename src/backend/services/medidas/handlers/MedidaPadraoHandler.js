const {QueryTypes} = require('sequelize')
const {NotFoundException,BadRequestException,ConflictException} = require("../../../exceptions")
class MedidaPadrao {
    constructor(medidaPadraoModel,clienteService,funcionarioService,sequelize){
        this.medidaPadraoModel = medidaPadraoModel
        this.clienteService = clienteService
        this.funcionarioService = funcionarioService
        this.sequelize = sequelize
    }

    async cadastrar(dados) {
        const medidas = dados.medidas[0]
        if(dados.cliente_id) {
            const buscaCliente = await this.clienteService.buscarCliente(dados.cliente_id)
            const buscaMedida = await this.buscarMedidaPorClienteId(dados.cliente_id)
            if(buscaMedida){
                throw new ConflictException('Ja existe uma medida cadastrada!')
            }
            return this.medidaPadraoModel.create({
                cliente_id: dados.cliente_id,
                sexo:medidas.sexo,
                tamanho: medidas.tamanho,
                ajuste: medidas.ajuste
            })
        }else if(dados.funcionario_id) {
            const buscaFuncionario = await this.funcionarioService.buscar_funcionario_pelo_id(dados.funcionario_id)
            const buscaMedida = await this.buscarMedidaPorFuncionarioId(dados.funcionario_id)
            if(buscaMedida){
                throw new ConflictException('Ja existe uma medida cadastrada!')
            }
            return this.medidaPadraoModel.create({
                funcionario_id: dados.funcionario_id,
                sexo: medidas.sexo,
                tamanho: medidas.tamanho,
                ajuste: medidas.ajuste
            })
        }else if(dados.item_medida_id) {
            return this.medidaPadraoModel.create({
                item_pedido_medida_id: dados.item_medida_id,
                sexo: medidas.sexo,
                tamanho: medidas.tamanho,
                ajuste: medidas.ajuste
            },{transaction:dados.transacao})
        }

    }

    async atualizar(dados){
        const medidas = dados.medidas[0]
        if(dados.cliente_id) {
            const buscaMedida = await this.buscarMedidaPorId(dados.medida_id)
            if(!buscaMedida || buscaMedida.cliente_id != dados.cliente_id){
                throw new NotFoundException('Medida não encontrada!')
            }
            return buscaMedida.update({
                sexo:medidas.sexo,
                tamanho: medidas.tamanho,
                ajuste: medidas.ajuste
            })
        
        }else if(dados.funcionario_id){
            const buscaMedida = await this.buscarMedidaPorId(dados.medida_id)
            if(!buscaMedida || !buscaMedida.funcionario_id || buscaMedida.funcionario_id!= dados.funcionario_id){
                throw new NotFoundException('Medida não encontrada!')
            }
            return buscaMedida.update({
                sexo:medidas.sexo,
                tamanho: medidas.tamanho,
                ajuste: medidas.ajuste
            })

        }else if(dados.item_medida_id) {
            const buscaMedida = await this.buscarPorItemPedidoMedidaIdEMedidaId(dados.medida_id,dados.item_medida_id)
            if(!buscaMedida){
                throw new NotFoundException('Medida não encontrada!')
            }
            return buscaMedida.update({
                sexo:medidas.sexo,
                tamanho: medidas.tamanho,
                ajuste: medidas.ajuste
            },{transaction:dados.transacao})
        }

    }

    async deletar(dados){
        const buscaMedida = await this.buscarMedidaPorId(dados.medida_id)
        if(!buscaMedida){
            throw new NotFoundException('Medida não encontrada!')
        }
        if(dados.cliente_id){
            if(!buscaMedida.cliente_id || buscaMedida.cliente_id != dados.cliente_id){
                throw new NotFoundException('Medida não encontrada!')
            }
        }else if(dados.funcionario_id){
            if(!buscaMedida.funcionario_id || buscaMedida.funcionario_id != dados.funcionario_id){
                throw new NotFoundException('Medida não encontrada!')
            }
        }else if(dados.item_pedido_medida_id){
            if(!buscaMedida.item_pedido_medida_id || buscaMedida.item_medida_id != dados.item_pedido_medida_id){
                throw new NotFoundException('Medida não encontrada!')
            }
        }
        return await buscaMedida.destroy()
    }

    buscarMedidaPorClienteId(cliente_id){
        return this.medidaPadraoModel.findOne({where:{cliente_id:cliente_id}})
    }

    buscarMedidaPorFuncionarioId(funcionario_id){
        return this.medidaPadraoModel.findOne({where:{funcionario_id:funcionario_id}})
    }

    buscarPorItemPedidoMedidaIdEMedidaId(id,itemMedidaId){
        return this.medidaPadraoModel.findOne({where:{id:id,item_pedido_medida_id:itemMedidaId}})
    }

    buscarMedidaPorId(medidaPadrao_id){
        return this.medidaPadraoModel.findOne({where:{id:medidaPadrao_id}})
    }

    async buscarMedidaPorItemId(id){
        let dados = await this.sequelize.query(`
                SELECT
                    json_group_array(
                        json_object(
                            'id',mp.id,
                            'vinculo_id',ipm.id,
                            'quantidade',ipm.quantidade,
                            'tamanho',mp.tamanho,
                            'ajuste',mp.ajuste,
                            'sexo',mp.sexo,
                            'criacao',json_object(
                                'data',DATE(mp.createdAt),
                                'hora',strftime('%H:%M', mp.createdAt, '-4 hours')
                            ),
                            'atualizacao',json_object(
                                'data',DATE(mp.updatedAt),
                                'hora',strftime('%H:%M', mp.updatedAt, '-4 hours')
                            )
                        )
                    ) AS medidas
                FROM medidas_padrao mp
                INNER JOIN item_pedido_medidas ipm ON mp.item_pedido_medida_id = ipm.id
                INNER JOIN itens_pedidos ip ON  ipm.item_pedido_id = ip.id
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
        return this.medidaPadraoModel.findOne({ where: { item_pedido_medida_id: id } })
    }

    buscarporMedidaIdEClienteId(medidaPadrao_id,cliente_id){
        return this.medidaPadraoModel.findOne({where:{id:medidaPadrao_id,cliente_id:cliente_id}})
    }

    buscarporMedidaIdEFuncionarioId(medidaPadrao_id,funcionario_id){
        return this.medidaPadraoModel.findOne({where:{id:medidaPadrao_id,funcionario_id:funcionario_id}})
    }

}

module.exports = MedidaPadrao