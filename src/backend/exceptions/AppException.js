class AppException extends Error{
    constructor(message, statusCode, code){
        super(message)
        this.name = this.constructor.name
        this.statusCode = statusCode
        this.code = code

        Error.captureStackTrace(this. this.constructor)
    }
}

module.exports = AppException