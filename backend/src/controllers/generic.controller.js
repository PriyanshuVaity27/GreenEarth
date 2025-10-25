// src/controllers/generic.controller.js
const genericService = require('../services/generic.service');
const responseHandler = require('../utils/responseHandler');

/**
 * Factory function to create a CRUD controller for a specific Mongoose Model.
 */
const createGenericController = (Model) => {

    const modelName = Model.modelName;

    const getEntities = async (req, res) => {
        try {
            const entities = await genericService.getEntities(Model, req.user);
            responseHandler.success(res, entities);
        } catch (error) {
            responseHandler.error(res, error.message, error.statusCode || 500);
        }
    };

    const createEntity = async (req, res) => {
        try {
            const entity = await genericService.createEntity(Model, req.body, req.user._id);
            responseHandler.success(res, entity, 201, `${modelName} created successfully.`);
        } catch (error) {
            responseHandler.error(res, error.message, error.statusCode || 500);
        }
    };

    const updateEntity = async (req, res) => {
        const { id } = req.params;
        const updateData = req.body;
    
        try {
            if (req.user.role === 'admin') {
                const updatedEntity = await genericService.adminUpdateEntity(Model, id, updateData);
                return responseHandler.success(res, updatedEntity, 200, `${modelName} updated successfully (Admin).`);
            } else {
                const pendingAction = await genericService.employeeRequestAction(
                    Model, id, updateData, 'Update', req.user._id
                );
                return responseHandler.success(res, pendingAction, 202, `Update request for ${modelName} submitted for Admin approval.`);
            }
        } catch (error) {
            responseHandler.error(res, error.message, error.statusCode || 500);
        }
    };

    const deleteEntity = async (req, res) => {
        const { id } = req.params;
    
        try {
            if (req.user.role === 'admin') {
                await genericService.adminDeleteEntity(Model, id);
                return responseHandler.success(res, null, 200, `${modelName} deleted successfully (Admin).`);
            } else {
                const pendingAction = await genericService.employeeRequestAction(
                    Model, id, null, 'Delete', req.user._id
                );
                return responseHandler.success(res, pendingAction, 202, `Delete request for ${modelName} submitted for Admin approval.`);
            }
        } catch (error) {
            responseHandler.error(res, error.message, error.statusCode || 500);
        }
    };

    return {
        getEntities,
        createEntity,
        updateEntity,
        deleteEntity
    };
};

module.exports = { createGenericController };