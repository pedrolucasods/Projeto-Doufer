const { z } = require('zod')

const formCadastroTipoClienteSchema = z.enum(["pessoa","empresa"])

module.exports = { formCadastroTipoClienteSchema }