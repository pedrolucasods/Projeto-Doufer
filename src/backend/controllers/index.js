const {
    clienteController
} = require("../config/container/index.js")

module.exports = {
    clientes: clienteController,
    funcionarios: require('./funcionario'),
    home: require('./home'),
    pedido: require('./pedido'),
    medida: require('./medida'),
    item_pedido:require('./item_pedido')
}