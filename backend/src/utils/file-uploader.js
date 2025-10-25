// src/utils/file-uploader.js
const logger = require('./logger');

/**
 * Processes files uploaded via multer and returns an array of URLs/paths.
 * @param {Array<Object>} files - Array of files from multer (req.files).
 * @param {string} entityName - The entity name for logging (e.g., 'Land').
 */
const processUploadedFiles = (files, entityName) => {
    if (!files || files.length === 0) {
        return [];
    }
    
    // In a real application, files would be uploaded to S3, Azure Blob, etc.,
    // and this function would return the public URLs.
    const fileDetails = files.map(file => ({
        // Assuming file_type is passed in a hidden field or derived, 
        // but for now, we'll use a placeholder.
        file_type: file.fieldname, 
        url: `/uploads/${file.fieldname}/${file.filename}`, // Local path URL
        originalName: file.originalname,
    }));

    logger.info(`Successfully processed ${files.length} files for ${entityName}.`);
    return fileDetails;
};

module.exports = { processUploadedFiles };