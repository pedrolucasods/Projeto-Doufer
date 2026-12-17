const {clienteController} = require("./clientes.container")
const {funcionarioController} = require("./funcionarios.container")
const {pedidoController} = require("./pedidos.container")
const {itemPedidoController} = require("./itensPedidos.container")

module.exports = {
    clienteController,
    funcionarioController,
    pedidoController,
    itemPedidoController
}