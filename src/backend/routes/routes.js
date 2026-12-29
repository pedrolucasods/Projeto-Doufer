const express = require('express')
const home = express.Router()
const clientes = express.Router()
const funcionarios = express.Router()
const pedidos = express.Router()
const itens_pedidos = express.Router()
const medidas = express.Router()
const router = express.Router()
const controllers = require('../controllers/index')

function controllerHandler(controller, method) {
    return function(req,res,next) {
        return controller[method](req,res,next)
    }
}

const ROUTES = {
    CLIENTES: '/clientes',
    FUNCIONARIOS: '/funcionarios',
    PEDIDOS: '/pedidos',
    MEDIDAS: '/medidas',
    ITEM_PEDIDOS: '/itens-pedido'
}

// home
home.get('/', controllerHandler(controllers.home, 'home'))
router.use('/',home)

// clientes
clientes.route('/')
    .get(controllerHandler(controllers.clientes, 'listar'))
    .post(controllerHandler(controllers.clientes, 'cadastrar'))

clientes.route('/:id')
    .put(controllerHandler(controllers.clientes, 'editar'))
    .delete(controllerHandler(controllers.clientes, 'deletar'))
clientes.get('/cadastro', controllerHandler(controllers.clientes, 'formulario_cadastrar'))
clientes.get('/editar/:id', controllerHandler(controllers.clientes, 'formulario_editar'))
clientes.get('/detalhes/:id', controllerHandler(controllers.clientes, 'detalhes'))
router.use('/clientes',clientes)

// funcionarios
funcionarios.get("/empresa/:id",controllerHandler(controllers.funcionarios, 'listar'))

funcionarios.get('/empresa/:id/cadastro',controllerHandler(controllers.funcionarios, 'formulario_cadastrar_funcionario'))

funcionarios.route('/')
    .post(controllerHandler(controllers.funcionarios, 'cadastrar'))
    .put(controllerHandler(controllers.funcionarios, 'atualizar'))

funcionarios.get('/atualizar/:id',controllerHandler(controllers.funcionarios, 'formulario_atualizar_funcionario'))

funcionarios.route('/:id')
    .get(controllerHandler(controllers.funcionarios, 'buscar_funcionario'))
    .delete(controllerHandler(controllers.funcionarios, 'deletar'))

router.use('/funcionarios',funcionarios)

// pedidos
pedidos.route('/')
    .post(controllerHandler(controllers.pedido, 'cadastrarPedido'))
    .get(controllerHandler(controllers.pedido, 'pedidos'))

pedidos.route('/:id')
    .put(controllerHandler(controllers.pedido, 'editarPedido'))
    .delete(controllerHandler(controllers.pedido, 'deletarPedido'))
pedidos.get('/cadastrarPedido', controllerHandler(controllers.pedido, 'formCadastrarPedido'))
pedidos.get('/editar/:id/cliente/:clienteId', controllerHandler(controllers.pedido, 'formEditarPedido'))
pedidos.get('/editar/:id',controllerHandler(controllers.pedido, 'formEditarPedido'))
pedidos.get('/PedidosCliente/:id', controllerHandler(controllers.pedido, 'pedidosCliente'))
pedidos.get('/detalhes/:id', controllerHandler(controllers.pedido, 'detalhesPedido'))
router.use('/pedidos',pedidos)

itens_pedidos.get('/detalhes/:id', controllerHandler(controllers.item_pedido, 'detalhes'))
router.use('/itens-pedidos',itens_pedidos)

// medidas
medidas.get('/clientes/:clienteId/cadastro/sob/feminina', controllerHandler(controllers.medida, 'formulario_cadastro_medidas_cliente_sob_medida_feminina'))
medidas.get('/clientes/:clienteId/:medidaId/sob/feminina', controllerHandler(controllers.medida, 'formulario_atualizar_medidas_cliente_sob_medida_feminina'))
medidas.get('/clientes/:clienteId/cadastro/sob/masculina', controllerHandler(controllers.medida, 'formulario_cadastro_medidas_cliente_sob_medida_masculina'))
medidas.get('/clientes/:clienteId/:medidaId/sob/masculina', controllerHandler(controllers.medida, 'formulario_atualizar_medidas_cliente_sob_medida_masculina'))
medidas.get('/clientes/:clienteId/cadastro/padrao', controllerHandler(controllers.medida, 'formulario_cadastro_medidas_cliente_padrao'))
medidas.get('/clientes/listar/:id', controllerHandler(controllers.medida, 'listar_medidas_cliente'))
medidas.get('/clientes/:clienteId/:medidaId/padrao', controllerHandler(controllers.medida, 'formulario_atualizar_medidas_cliente_padrao'))
medidas.get('/funcionarios/:funcionarioId/cadastro/sob/masculina', controllerHandler(controllers.medida, 'formulario_cadastro_medidas_funcionario_sob_medida_masculina'))
medidas.get('/funcionarios/:funcionarioId/:medidaId/sob/masculina', controllerHandler(controllers.medida, 'formulario_atualizar_medidas_funcionario_sob_medida_masculina'))
medidas.get('/funcionarios/:funcionarioId/cadastro/sob/feminina', controllerHandler(controllers.medida, 'formulario_cadastro_medidas_funcionario_sob_medida_feminina'))
medidas.get('/funcionarios/:funcionarioId/:medidaId/sob/feminina', controllerHandler(controllers.medida, 'formulario_atualizar_medidas_funcionario_sob_medida_feminina'))
medidas.get('/funcionarios/:funcionarioId/cadastro/padrao', controllerHandler(controllers.medida, 'formulario_cadastro_medidas_funcionario_padrao'))
medidas.get('/funcionarios/:funcionarioId/:medidaId/padrao', controllerHandler(controllers.medida, 'formulario_atualizar_medidas_funcionario_padrao'))
medidas.get('/funcionarios/listar/:id', controllerHandler(controllers.medida, 'listar_medidas_funcionario'))
medidas.post('/clientes', controllerHandler(controllers.medida, 'cadastrar_medida_cliente'))
medidas.post('/funcionarios', controllerHandler(controllers.medida, 'cadastrar_medida_funcionario'))
medidas.post('/itens-pedidos', controllerHandler(controllers.medida, 'cadastrar_medida_itemPedido'))
medidas.put('/itens-pedidos', controllerHandler(controllers.medida, 'atualizar_medida_itemPedido'))
medidas.put('/clientes', controllerHandler(controllers.medida, 'atualizar_medida_cliente'))
medidas.put('/funcionarios', controllerHandler(controllers.medida, 'atualizar_medida_funcionario'))
medidas.delete('/clientes', controllerHandler(controllers.medida, 'deletar_medida_cliente'))
medidas.delete('/funcionarios', controllerHandler(controllers.medida, 'deletar_medida_funcionario'))
medidas.delete('/itens-pedidos/:vinculoId', controllerHandler(controllers.medida, 'deletar_medida_itemPedido'))

medidas.get('/itens-pedidos/:id/padrao', controllerHandler(controllers.medida, 'listar_medidas_item_pedido_padrao'))
medidas.get('/itens-pedidos/:id/SobMedida/feminina', controllerHandler(controllers.medida, 'listar_medidas_item_pedido_sob_medida_feminina'))
medidas.get('/itens-pedidos/:id/SobMedida/masculina', controllerHandler(controllers.medida, 'listar_medidas_item_pedido_sob_medida_masculina'))
medidas.get('/itens-pedidos/:id/cadastro/padrao', controllerHandler(controllers.medida, 'formulario_cadastro_medidas_padrao_item_pedido'))
medidas.get('/itens-pedidos/:id/cadastro/SobMedida/feminina', controllerHandler(controllers.medida, 'formulario_cadastro_medidas_sob_medida_item_pedido_feminina'))
medidas.get('/itens-pedidos/:id/cadastro/SobMedida/masculina', controllerHandler(controllers.medida, 'formulario_cadastro_medidas_sob_medida_item_pedido_masculina'))

medidas.get('/itens-pedidos/:id/atualizar/padrao', controllerHandler(controllers.medida, 'formulario_atualizar_medidas_padrao_item_pedido'))
medidas.get('/itens-pedidos/:id/atualizar/SobMedida/feminina', controllerHandler(controllers.medida, 'formulario_atualizar_medidas_sob_medida_feminina_item_pedido'))
medidas.get('/itens-pedidos/:id/atualizar/SobMedida/masculina', controllerHandler(controllers.medida, 'formulario_atualizar_medidas_sob_medida_masculina_item_pedido'))

router.use('/medidas',medidas)


module.exports = router




