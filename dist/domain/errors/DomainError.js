"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DomainError = void 0;
/**
 * Base class for expected domain failures (mapped to HTTP by the error middleware).
 */
class DomainError extends Error {
    cause;
    constructor(message, options) {
        super(message);
        this.name = new.target.name;
        this.cause = options?.cause;
    }
}
exports.DomainError = DomainError;
//# sourceMappingURL=DomainError.js.map