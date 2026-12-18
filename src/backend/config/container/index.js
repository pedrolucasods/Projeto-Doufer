const {homePageController} = require("./home.container")
const {clienteController} = require("./clientes.container")
const {funcionarioController} = require("./funcionarios.container")
const {pedidoController} = require("./pedidos.container")
const {itemPedidoController} = require("./itensPedidos.container")
const {medidaController} = require("./medidas/medidas.container")

module.exports = {
    clienteController,
    funcionarioController,
    pedidoController,
    itemPedidoController,
    medidaController,
    homePageController
}