import { NextFunction, Request, Response } from 'express';
/**
 * Maps domain and validation errors to JSON responses; unknown errors become 500.
 */
export declare function errorHandler(err: unknown, _req: Request, res: Response, next: NextFunction): void;
//# sourceMappingURL=errorHandler.d.ts.map