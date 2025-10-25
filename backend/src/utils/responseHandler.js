// src/utils/responseHandler.js
const success = (res, data, statusCode = 200, message = 'Success') => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

const error = (res, message = 'Server Error', statusCode = 500) => {
  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = { success, error };