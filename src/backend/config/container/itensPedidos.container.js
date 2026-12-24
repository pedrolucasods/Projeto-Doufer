const sequelize = require("../../database")
const modelItemPedido = require("../../models/itensPedidos")

const ItemPedidoService = require("../../services/itenspedido")
const ItemPedidoController = require("../../controllers/item_pedido")

const itemPedidoService = new ItemPedidoService(modelItemPedido,sequelize)
const itemPedidoController = new ItemPedidoController(itemPedidoService)

module.exports = {
    itemPedidoService,
    itemPedidoController
}