// src/middlewares/upload.middleware.js
const { landFileUpload } = require('../config/multer');
const responseHandler = require('../utils/responseHandler');

const handleLandFileUpload = (req, res, next) => {
    landFileUpload(req, res, (err) => {
        if (err) {
            // Handle Multer errors (file size, file type)
            if (err instanceof multer.MulterError) {
                return responseHandler.error(res, `File upload error: ${err.message}`, 400);
            }
            // Handle other errors (fileFilter error)
            return responseHandler.error(res, err.message, 400);
        }
        // Success
        next();
    });
};

module.exports = { handleLandFileUpload };