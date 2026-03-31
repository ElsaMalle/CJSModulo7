import { AppError, InternalServerError } from '../utils/errors.util.js'
import { Logger } from '../utils/logger.js'

const logger = new Logger()

export const errorHandler = (err, req, res, next) => {

    if(!(err instanceof AppError)) {
        err = new InternalServerError(
            err.message || 'Error inesperado',
            'Ocurrio un error inesperado'
        )
    }

    const errorResponse = {
        message: err.message,
        statusCode: err.statusCode,
        error: err.details
    }

    logger.error(err.message)

    res.status(err.statusCode).json(errorResponse)
}