const { cadastroClienteSchema } = require('./schemas/clientes/cadastro_cliente.schema')
const { atualizarClienteSchema } = require('./schemas/clientes/editar_cliente.schema')
const { cadastroFuncionarioSchema } = require('./schemas/funcionario/cadastro_funcionario.schema')
const { atualizarFuncionarioSchema } = require('./schemas/funcionario/atualizar_funcionario.schema')

const { cadastroPedidoSchema } = require('./schemas/pedidos/cadastro_pedido.schema')
const { editarPedidoSchema } = require("./schemas/pedidos/editar_pedido.schema")
const { formCadastroTipoClienteSchema } = require('./schemas/pedidos/form_cadastro_tipo_cliente.schema')

const { cadastroMedidaClienteSchema } = require('./schemas/medidas/cliente/cadastro_medida_cliente.schema')
const { atualizarMedidaClienteSchema } = require('./schemas/medidas/cliente/atualizar_medida_cliente.schema')
const { deletarMedidaClienteSchema } = require('./schemas/medidas/cliente/deletar_medida_cliente.schema')

const { cadastroMedidaFuncionarioSchema } = require('./schemas/medidas/funcionario/cadastro_medida_funcionario.schema')
const { atualizarMedidaFuncionarioSchema } = require('./schemas/medidas/funcionario/atualizar_medida_funcionario.schema')
const { deletarMedidaFuncionarioSchema } = require('./schemas/medidas/funcionario/deletar_medida_funcionario.schema')

const { cadastroMedidaItemPedidoSchema } = require('./schemas/medidas/item_pedido/cadastro_medida_item_pedido.schema')
const { atualizarMedidaItemPedidoSchema } = require('./schemas/medidas/item_pedido/atualizar_medida_item_pedido.schema')

module.exports = { 
    cadastroClienteSchema,
    atualizarClienteSchema,
    cadastroFuncionarioSchema,
    atualizarFuncionarioSchema,
    cadastroPedidoSchema,
    editarPedidoSchema,
    formCadastroTipoClienteSchema,
    cadastroMedidaClienteSchema,
    atualizarMedidaClienteSchema,
    deletarMedidaClienteSchema,
    cadastroMedidaFuncionarioSchema,
    atualizarMedidaFuncionarioSchema,
    deletarMedidaFuncionarioSchema,
    cadastroMedidaItemPedidoSchema,
    atualizarMedidaItemPedidoSchema
}