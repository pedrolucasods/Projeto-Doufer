const AppException = require("./AppException")

class ForbiddenException extends AppException{
    constructor(message="Você não tem permissão para acessar este recurso ou realizar esta ação"){
        super(message, 403, 'FORBIDDEN')
    }
}

module.exports = ForbiddenException