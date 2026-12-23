const sequelize = require("../../database")
const modelPedido = require("../../models/pedidos")
const {clienteService} = require("./clientes.container")
const {itemPedidoService} = require("./itensPedidos.container")

const PedidoService = require("../../services/pedido")
const PedidoController = require("../../controllers/pedido")
const {cadastroPedidoSchema,editarPedidoSchema,formCadastroTipoClienteSchema} = require("../../validators")

const pedidoService = new PedidoService(modelPedido,clienteService,itemPedidoService,sequelize)
const pedidoController = new PedidoController(pedidoService,clienteService,cadastroPedidoSchema,editarPedidoSchema,formCadastroTipoClienteSchema)

module.exports = {
    pedidoService,
    pedidoController
}