const AppException = require("./AppException")

class UnauthorizedException extends AppException{
    constructor(message="Sua sessão expirou ou você não está autenticado. Faça login novamente."){
        super(message, 401, 'UNAUTHORIZED')
    }
}

module.exports = UnauthorizedException