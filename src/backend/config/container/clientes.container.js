const sequelize = require("../../database")
const Cliente = require("../../models/cliente")

const ClienteService = require("../../services/cliente")

const ClienteController = require("../../controllers/cliente")
const { cadastroClienteSchema, atualizarClienteSchema } = require('../../validators')

const clienteService = new ClienteService(Cliente,sequelize)
const clienteController = new ClienteController(clienteService,cadastroClienteSchema,atualizarClienteSchema)

module.exports = {
    clienteService,
    clienteController
}