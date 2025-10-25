// src/utils/errorHandler.js
class CustomError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        // Ensure the name of this error is the name of the class
        this.name = this.constructor.name;
        // Capturing the stack trace in V8
        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = CustomError;