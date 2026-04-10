/**
 * Base class for expected domain failures (mapped to HTTP by the error middleware).
 */
export declare abstract class DomainError extends Error {
    readonly cause?: unknown;
    protected constructor(message: string, options?: {
        cause?: unknown;
    });
}
//# sourceMappingURL=DomainError.d.ts.map