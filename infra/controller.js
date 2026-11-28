import { InternalServerError, MethodNotAllowedError } from "infra/erros";

function onNoMatchHandler(request, response) {
    const publicErrorObject = new MethodNotAllowedError();

    response.status(publicErrorObject.statusCode).json(publicErrorObject);
};

function onErrorHandler(error, request, response) {
    const publicErrorObject = new InternalServerError({
        statusCode: error.statusCode || 500,
        cause: error,
    });

    console.error(publicErrorObject);

    response.status(publicErrorObject.statusCode).json(publicErrorObject);
}

const controller = {
    errorHandlers: {
        onNoMatch: onNoMatchHandler,
        onError: onErrorHandler,
    }
};



export default controller;