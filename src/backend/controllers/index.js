const {
    clienteController,
    funcionarioController,
    pedidoController,
    itemPedidoController
} = require("../config/container")

module.exports = {
    clientes: clienteController,
    funcionarios: funcionarioController,
    home: require('./home'),
    pedido: pedidoController,
    medida: require('./medida'),
    item_pedido:itemPedidoController
}