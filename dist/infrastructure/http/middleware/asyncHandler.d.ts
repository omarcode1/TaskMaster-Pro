import { NextFunction, Request, Response } from 'express';
type AsyncRoute = (req: Request, res: Response, next: NextFunction) => Promise<void> | void;
/**
 * Wraps an async route so rejections are forwarded to Express error middleware.
 */
export declare function asyncHandler(fn: AsyncRoute): AsyncRoute;
export {};
//# sourceMappingURL=asyncHandler.d.ts.map