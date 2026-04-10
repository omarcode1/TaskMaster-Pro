"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateBody = validateBody;
exports.validateQuery = validateQuery;
exports.validateParams = validateParams;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const ValidationRequestError_1 = require("../errors/ValidationRequestError");
/**
 * Validates `req.body` against a DTO class and assigns the instance to `res.locals.validatedBody`.
 */
function validateBody(DtoClass) {
    return async (req, res, next) => {
        const instance = (0, class_transformer_1.plainToInstance)(DtoClass, req.body, {
            enableImplicitConversion: true,
        });
        const errors = await (0, class_validator_1.validate)(instance, {
            whitelist: true,
            forbidNonWhitelisted: true,
        });
        if (errors.length > 0) {
            next(new ValidationRequestError_1.ValidationRequestError(errors));
            return;
        }
        res.locals.validatedBody = instance;
        next();
    };
}
/**
 * Validates `req.query` against a DTO class and assigns the instance to `res.locals.validatedQuery`.
 */
function validateQuery(DtoClass) {
    return async (req, res, next) => {
        const instance = (0, class_transformer_1.plainToInstance)(DtoClass, req.query, {
            enableImplicitConversion: true,
        });
        const errors = await (0, class_validator_1.validate)(instance, {
            whitelist: true,
            forbidNonWhitelisted: true,
        });
        if (errors.length > 0) {
            next(new ValidationRequestError_1.ValidationRequestError(errors));
            return;
        }
        res.locals.validatedQuery = instance;
        next();
    };
}
/**
 * Validates `req.params` against a DTO class and assigns the instance to `res.locals.validatedParams`.
 */
function validateParams(DtoClass) {
    return async (req, res, next) => {
        const instance = (0, class_transformer_1.plainToInstance)(DtoClass, req.params, {
            enableImplicitConversion: true,
        });
        const errors = await (0, class_validator_1.validate)(instance, {
            whitelist: true,
            forbidNonWhitelisted: true,
        });
        if (errors.length > 0) {
            next(new ValidationRequestError_1.ValidationRequestError(errors));
            return;
        }
        res.locals.validatedParams = instance;
        next();
    };
}
//# sourceMappingURL=validateRequest.js.map