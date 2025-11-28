module.exports = {
    success: (res, message, data = null) => {
        return res.status(200).json({
            status: "success",
            message,
            data
        });
    },

    error: (res, message, statusCode = 500) => {
        return res.status(statusCode).json({
            status: "error",
            message
        });
    }
};
