const {
    clienteController,
    funcionarioController
} = require("../config/container")

module.exports = {
    clientes: clienteController,
    funcionarios: funcionarioController,
    home: require('./home'),
    pedido: require('./pedido'),
    medida: require('./medida'),
    item_pedido:require('./item_pedido')
}