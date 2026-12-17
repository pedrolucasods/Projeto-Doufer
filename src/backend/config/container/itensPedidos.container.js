const sequelize = require("sequelize")
const modelItemPedido = require("../../models/itensPedidos")
const ItemPedidoService = require("../../services/itenspedido")

const itemPedidoService = new ItemPedidoService(modelItemPedido,sequelize)

module.exports = {
    itemPedidoService
}