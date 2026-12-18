const {
    clienteController,
    funcionarioController,
    pedidoController,
    itemPedidoController,
    medidaController,
    homePageController
} = require("../config/container")

module.exports = {
    clientes: clienteController,
    funcionarios: funcionarioController,
    home: homePageController,
    pedido: pedidoController,
    medida: medidaController,
    item_pedido:itemPedidoController
}