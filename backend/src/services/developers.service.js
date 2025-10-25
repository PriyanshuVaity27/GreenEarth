// src/services/developers.service.js
const { getEntities, createEntity, adminUpdateEntity, adminDeleteEntity, employeeRequestAction } = require('./generic.service');

// All developer company types use the same generic service functions
module.exports = {
    getEntities,
    createEntity,
    adminUpdateEntity,
    adminDeleteEntity,
    employeeRequestAction,
};