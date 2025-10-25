// src/services/inventory.service.js
const { getEntities, createEntity, adminUpdateEntity, adminDeleteEntity, employeeRequestAction } = require('./generic.service');

// All inventory types use the same generic service functions
module.exports = {
    getEntities,
    createEntity,
    adminUpdateEntity,
    adminDeleteEntity,
    employeeRequestAction,
};