// API Response formatter
const success = (data, message = 'Success') => {
    return {
        success: true,
        message,
        data
    };
};

const error = (message = 'Error', statusCode = 500) => {
    return {
        success: false,
        message,
        statusCode
    };
};

module.exports = { success, error };
