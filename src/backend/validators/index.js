const { cadastroClienteSchema } = require('./schemas/clientes/cadastro_cliente.schema')
const { atualizarClienteSchema } = require('./schemas/clientes/editar_cliente.schema')
const { cadastroFuncionarioSchema } = require('./schemas/funcionario/cadastro_funcionario.schema')
const { atualizarFuncionarioSchema } = require('./schemas/funcionario/atualizar_funcionario.schema')

module.exports = { 
    cadastroClienteSchema,
    atualizarClienteSchema,
    cadastroFuncionarioSchema,
    atualizarFuncionarioSchema
}