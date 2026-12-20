const AppException = require('./AppException');

class ConflictException extends AppException {
    constructor(message = 'Conflito de estado. O recurso já existe ou há inconsistência nos dados.') {
        super(message, 409, 'CONFLICT');
    }
}

module.exports = ConflictException;