"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const DomainError_1 = require("../../../domain/errors/DomainError");
const TaskNotFoundError_1 = require("../../../domain/errors/TaskNotFoundError");
const ValidationRequestError_1 = require("../errors/ValidationRequestError");
function flattenValidationErrors(errors) {
    const out = [];
    const walk = (e, prefix) => {
        const field = prefix ? `${prefix}.${e.property}` : e.property;
        if (e.constraints) {
            out.push({ field, messages: Object.values(e.constraints) });
        }
        if (e.children?.length) {
            for (const child of e.children) {
                walk(child, field);
            }
        }
    };
    for (const e of errors) {
        walk(e, '');
    }
    return out;
}
/**
 * Maps domain and validation errors to JSON responses; unknown errors become 500.
 */
function errorHandler(err, _req, res, next) {
    if (res.headersSent) {
        next(err);
        return;
    }
    if (err instanceof ValidationRequestError_1.ValidationRequestError) {
        res.status(400).json({
            error: 'Validation failed',
            details: flattenValidationErrors(err.errors),
        });
        return;
    }
    if (err instanceof TaskNotFoundError_1.TaskNotFoundError) {
        res.status(404).json({ error: err.message });
        return;
    }
    if (err instanceof DomainError_1.DomainError) {
        res.status(400).json({ error: err.message });
        return;
    }
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
}
//# sourceMappingURL=errorHandler.js.map