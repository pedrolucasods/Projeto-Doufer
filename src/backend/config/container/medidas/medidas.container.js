const sequelize = require("../../../database")
const itemPedidoMedidaModel = require("../../../models/item_pedido_medida")
const itemPedidoMedidaFuncionarioModel = require("../../../models/item_pedido_medida_funcionarios")
const medidaPadraoModel = require("../../../models/medidas_padrao")
const sobMedidaFemininaModel = require("../../../models/medida_sob_medida_feminina")
const sobMedidaMasculinaModel = require("../../../models/medida_sob_medida_masculina")

const MedidasClienteService = require("../../../services/medidas/medidas_clientes")
const MedidasFuncionarioService = require("../../../services/medidas/medidas_funcionarios")
const ItemPedidoMedidaFuncionarioService = require("../../../services/medidas/item_pedido_medida_funcionario")
const ItemPedidoMedidaService = require("../../../services/medidas/item_pedido_medida")
const MedidaController = require("../../../controllers/medida")

const {
    feminioHandlerSobMedida,
    masculinoHandlerSobMedida,
    medidaPadraoHandler
} = require("./handlers/handlers_medidas.container")
const {funcionarioService} = require("../funcionarios.container")
const {itemPedidoService} = require("../itensPedidos.container")
const {pedidoService} = require("../pedidos.container")

const medidasClienteService = new MedidasClienteService(medidaPadraoHandler,feminioHandlerSobMedida,masculinoHandlerSobMedida,sequelize)

const itemPedidoMedidaFuncionarioService = new ItemPedidoMedidaFuncionarioService(
    medidaPadraoHandler,
    feminioHandlerSobMedida,
    masculinoHandlerSobMedida,
    itemPedidoMedidaFuncionarioModel,
    funcionarioService,
    sequelize
)

const medidasFuncionarioService = new MedidasFuncionarioService(medidaPadraoHandler, feminioHandlerSobMedida,
    masculinoHandlerSobMedida,itemPedidoMedidaFuncionarioService,sequelize)

const itemPedidoMedidaService = new ItemPedidoMedidaService(
    medidaPadraoHandler,
    feminioHandlerSobMedida,
    masculinoHandlerSobMedida,
    itemPedidoMedidaModel,
    medidaPadraoModel,
    sobMedidaFemininaModel,
    sobMedidaMasculinaModel,
    itemPedidoService,
    pedidoService,
    itemPedidoMedidaFuncionarioService,
    sequelize
)

const {cadastroMedidaClienteSchema,
    atualizarMedidaClienteSchema,
    deletarMedidaClienteSchema,
    cadastroMedidaFuncionarioSchema,
    atualizarMedidaFuncionarioSchema,
    deletarMedidaFuncionarioSchema,
    cadastroMedidaItemPedidoSchema,
    atualizarMedidaItemPedidoSchema} = require('../../../validators')

const medidaController = new MedidaController(
    itemPedidoMedidaService,
    medidasClienteService,
    medidasFuncionarioService,
    cadastroMedidaClienteSchema,
    atualizarMedidaClienteSchema,
    deletarMedidaClienteSchema,
    cadastroMedidaFuncionarioSchema,
    atualizarMedidaFuncionarioSchema,
    deletarMedidaFuncionarioSchema,
    cadastroMedidaItemPedidoSchema,
    atualizarMedidaItemPedidoSchema
)

module.exports = {
    medidaController
}