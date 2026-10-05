const {QueryTypes} = require('sequelize')
const sequelize = require('../../database')
const medidaPadraoHandler = require('./handlers/MedidaPadraoHandler')
const medidaSobMedidaFemininaHandler = require('./handlers/FemininoHandlerSobMedida')
const medidaSobMedidaMasculinaHandler = require('./handlers/MasculinoHandlerSobMedida')
const modelItemPedidoMedidaFuncionario = require('../../models/item_pedido_medida_funcionarios')
const ServiceFuncionario = require('../funcionario')
const funcionario = require('../funcionario')

class ItemPedidoMedidaFuncionario{
    constructor(){
        this.medidaPadraoHandler = medidaPadraoHandler
        this.medidaSobMedidaFemininaHandler = medidaSobMedidaFemininaHandler
        this.medidaSobMedidaMasculinaHandler = medidaSobMedidaMasculinaHandler

        this.campoPadrao = "medida_padrao_id"
        this.campoSobMedidaFeminina = "medida_sob_medida_feminina_id"
        this.campoSobMedidaMasculina = "medida_sob_medida_masculina_id"
    }

    obterHandler(dados){
        if(dados.tipo_medida == "padrao"){
            const query_cadastro = async(dados,medida_id)=>{
                const cadastro = await modelItemPedidoMedidaFuncionario.create({
                    item_pedido_medida_id:dados.item_pedido_medida_id,
                    funcionario_id:dados.funcionario_id,
                    medida_padrao_id:medida_id
                },{transaction:dados.transacao})
            }
            return [this.medidaPadraoHandler,query_cadastro]

        }else if(dados.tipo_medida == "sob_medida" && dados.medidas[0].sexo == "feminino"){
            const query_cadastro = async(dados,medida_id)=>{
                const cadastro = await modelItemPedidoMedidaFuncionario.create({
                    item_pedido_medida_id:dados.item_pedido_medida_id,
                    funcionario_id:dados.funcionario_id,
                    medida_sob_medida_feminina_id:medida_id
                },{transaction:dados.transacao})
            }
            return [this.medidaSobMedidaFemininaHandler,query_cadastro]

        }else if(dados.tipo_medida == "sob_medida" && dados.medidas[0].sexo == "masculino"){
            const query_cadastro = async(dados,medida_id)=>{
                const cadastro = await modelItemPedidoMedidaFuncionario.create({
                    item_pedido_medida_id:dados.item_pedido_medida_id,
                    funcionario_id:dados.funcionario_id,
                    medida_sob_medida_masculina_id:medida_id
                },{transaction:dados.transacao})
            }
            return [this.medidaSobMedidaMasculinaHandler,query_cadastro]
        }else{
            throw new Error("Tipo de Medida Inválida!")
        }
        
    }

    obterCampo(dados){
        if(dados.tipo_medida == "padrao"){
            return this.campoPadrao
        }else if(dados.tipo_medida == "sob_medida" && dados.medidas[0].sexo == "feminino"){
            return this.campoSobMedidaFeminina
        }else if(dados.tipo_medida == "sob_medida" && dados.medidas[0].sexo == "masculino"){
            return this.campoSobMedidaMasculina
        }else{
            throw new Error("Tipo de Medida Inválida!")
        }
        
    }

    async cadastrar(dados){
        const [handler,query_cadastro] = this.obterHandler(dados)
        const busca_funcionario = await ServiceFuncionario.buscar_funcionario_pelo_id(dados.funcionario_id)

        if(!busca_funcionario || busca_funcionario.cliente_id != dados.cliente_id){
            throw new Error("Funcionário Inválido!")
        }

        const buscaMedida = await handler.buscarMedidaPorFuncionarioId(dados.funcionario_id)
        if(!buscaMedida){
            throw new Error("Medida Não encontrada!")
        }

        const vinculo_existente = await this.buscarVinculoPorFuncionarioIdEItemId(dados)
        if(vinculo_existente){
            throw new Error("Funcionário já possui vinculo de medida com esse Item!")
        }
        const cadastro = query_cadastro(dados,buscaMedida.id)
        return cadastro
    }

    async buscarVinculoPorFuncionarioIdEItemId(dados){
        const vinculo = await sequelize.query(`
            SELECT
                fpm.id AS vinculo_funcionario
            FROM item_pedido_medida_funcionarios fpm
            INNER JOIN item_pedido_medidas ipm ON fpm.item_pedido_medida_id = ipm.id
            INNER JOIN itens_pedidos ip ON ipm.item_pedido_id = ip.id
            INNER JOIN funcionarios f ON fpm.funcionario_id = f.id
            WHERE f.id = :f_id
            AND ip.id = :item_id;
        `,{
            replacements: {
                f_id:dados.funcionario_id,
                item_id:dados.item_pedido_id
            },
            type: QueryTypes.SELECT,
            plain: true
        })

        return vinculo
    }

    async buscarVinculoPorFuncionarioIdEMedidaId(dados){
        const campo = this.obterCampo(dados)
        const vinculo = await modelItemPedidoMedidaFuncionario.findOne({
            where:{
                funcionario_id:dados.funcionario_id,
                [campo]:dados.medida_id
            }
        })

        return vinculo
    }
}

module.exports = new ItemPedidoMedidaFuncionario()
