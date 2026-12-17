const {clienteController} = require("./clientes.container")
const {funcionarioController} = require("./funcionarios.container")
const {pedidoController} = require("./pedidos.container")

module.exports = {
    clienteController,
    funcionarioController,
    pedidoController
}