// src/services/projects.service.js
const { getEntities, createEntity, adminUpdateEntity, adminDeleteEntity, employeeRequestAction } = require('./generic.service');

// All project types use the same generic service functions
module.exports = {
    getEntities,
    createEntity,
    adminUpdateEntity,
    adminDeleteEntity,
    employeeRequestAction,
};