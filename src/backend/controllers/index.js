const {
    clienteController,
    funcionarioController,
    pedidoController
} = require("../config/container")

module.exports = {
    clientes: clienteController,
    funcionarios: funcionarioController,
    home: require('./home'),
    pedido: pedidoController,
    medida: require('./medida'),
    item_pedido:require('./item_pedido')
}