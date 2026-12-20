const AppException = require('./AppException');

class UnprocessableEntityException extends AppException {
    constructor(message = 'Não foi possível processar os dados. Verifique os campos destacados e tente novamente.') {
        super(message, 422, 'UNPROCESSABLE_ENTITY');
    }
}

module.exports = UnprocessableEntityException;