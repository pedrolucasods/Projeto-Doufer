const sequelize = require('../../../../database')
const medidaPadraoModel = require("../../../../models/medidas_padrao")
const medidaSobMedidaMasculinaModel = require("../../../../models/medida_sob_medida_masculina")
const medidaSobMedidaFemininaModel = require("../../../../models/medida_sob_medida_feminina")

const FemininoHandlerSobMedida = require("../../../../services/medidas/handlers/FemininoHandlerSobMedida")
const MasculinoHandlerSobMedida = require("../../../../services/medidas/handlers/MasculinoHandlerSobMedida")
const MedidaPadraoHandler = require("../../../../services/medidas/handlers/MedidaPadraoHandler")

const {clienteService} = require("../../clientes.container")
const {funcionarioService} = require("../../funcionarios.container")

const feminioHandlerSobMedida = new FemininoHandlerSobMedida(medidaSobMedidaFemininaModel,clienteService,funcionarioService,sequelize)
const masculinoHandlerSobMedida = new MasculinoHandlerSobMedida(medidaSobMedidaMasculinaModel,clienteService,funcionarioService,sequelize)
const medidaPadraoHandler = new MedidaPadraoHandler(medidaPadraoModel,clienteService,funcionarioService,sequelize)


module.exports = {
    feminioHandlerSobMedida,
    masculinoHandlerSobMedida,
    medidaPadraoHandler
}