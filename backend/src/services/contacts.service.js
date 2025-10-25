// src/services/contacts.service.js
const { getEntities, createEntity, adminUpdateEntity, adminDeleteEntity, employeeRequestAction } = require('./generic.service');
const { 
    ClientContact, 
    DeveloperContact, 
    IndividualOwner, 
    BrokerContact, 
    OtherContact 
} = require('../models/contacts'); // Assuming the index.js exports these models

// Export models for use in the Pending Actions service's dynamic lookup
const ContactModels = {
    ClientContact: ClientContact,
    DeveloperContact: DeveloperContact,
    IndividualOwner: IndividualOwner,
    BrokerContact: BrokerContact,
    OtherContact: OtherContact,
};

// All contact types use the same generic service functions
module.exports = {
    // Generic CRUD functions
    getEntities,
    createEntity,
    adminUpdateEntity,
    adminDeleteEntity,
    employeeRequestAction,
    
    // Model map for external use (e.g., Pending Actions service)
    ContactModels, 
};