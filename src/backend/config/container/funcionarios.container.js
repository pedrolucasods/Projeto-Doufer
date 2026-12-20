const sequelize = require("../../database")
const Funcionario = require("../../models/funcionarios")

const ClienteService = require('../../services/cliente')
const FuncionarioService = require("../../services/funcionario")

const FuncionarioController = require("../../controllers/funcionario")
const {cadastroFuncionarioSchema, atualizarFuncionarioSchema} = require('../../validators')

const funcionarioService = new FuncionarioService(Funcionario,ClienteService,sequelize)
const funcionarioController = new FuncionarioController(funcionarioService,cadastroFuncionarioSchema,atualizarFuncionarioSchema)

module.exports = {
    funcionarioService,
    funcionarioController
}