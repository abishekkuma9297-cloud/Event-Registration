const errorHandler = (err, req, res, next) => {

    console.error(err);

    let statusCode = err.statusCode || 500;

    let message = err.message || "Internal Server Error";

    if (err.name === "ValidationError") {

        statusCode = 400;

    }

    if (err.code === 11000) {

        statusCode = 409;

        message = "Duplicate value found.";

    }

    if (err.name === "CastError") {

        statusCode = 400;

        message = "Invalid resource ID.";

    }

    res.status(statusCode).json({

        success: false,

        message,

        stack:
            process.env.NODE_ENV === "development"
                ? err.stack
                : undefined

    });

};

module.exports = errorHandler;