"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidationRequestError = void 0;
/**
 * Carries class-validator failures to the global error handler (HTTP 400).
 */
class ValidationRequestError extends Error {
    errors;
    constructor(errors) {
        super('Validation failed');
        this.errors = errors;
        this.name = 'ValidationRequestError';
    }
}
exports.ValidationRequestError = ValidationRequestError;
//# sourceMappingURL=ValidationRequestError.js.map