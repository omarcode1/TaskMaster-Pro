import { ValidationError } from 'class-validator';
/**
 * Carries class-validator failures to the global error handler (HTTP 400).
 */
export declare class ValidationRequestError extends Error {
    readonly errors: ValidationError[];
    constructor(errors: ValidationError[]);
}
//# sourceMappingURL=ValidationRequestError.d.ts.map