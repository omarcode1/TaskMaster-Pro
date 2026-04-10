import { ClassConstructor } from 'class-transformer';
import { NextFunction, Request, Response } from 'express';
/**
 * Validates `req.body` against a DTO class and assigns the instance to `res.locals.validatedBody`.
 */
export declare function validateBody<T extends object>(DtoClass: ClassConstructor<T>): (req: Request, res: Response, next: NextFunction) => Promise<void>;
/**
 * Validates `req.query` against a DTO class and assigns the instance to `res.locals.validatedQuery`.
 */
export declare function validateQuery<T extends object>(DtoClass: ClassConstructor<T>): (req: Request, res: Response, next: NextFunction) => Promise<void>;
/**
 * Validates `req.params` against a DTO class and assigns the instance to `res.locals.validatedParams`.
 */
export declare function validateParams<T extends object>(DtoClass: ClassConstructor<T>): (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=validateRequest.d.ts.map