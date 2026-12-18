const AppException = require("./AppException")

class BadRequestException extends AppException{
    constructor(message="Solicitação Inválida"){
        super(message, 400, 'BAD_REQUEST')
    }
}

module.exports = BadRequestException