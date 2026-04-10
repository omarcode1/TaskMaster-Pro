import { ClassConstructor, plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { NextFunction, Request, Response } from 'express';
import { ValidationRequestError } from '../errors/ValidationRequestError';

/**
 * Validates `req.body` against a DTO class and assigns the instance to `res.locals.validatedBody`.
 */
export function validateBody<T extends object>(DtoClass: ClassConstructor<T>) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const instance = plainToInstance(DtoClass, req.body, {
      enableImplicitConversion: true,
    });
    const errors = await validate(instance, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });
    if (errors.length > 0) {
      next(new ValidationRequestError(errors));
      return;
    }
    res.locals.validatedBody = instance;
    next();
  };
}

/**
 * Validates `req.query` against a DTO class and assigns the instance to `res.locals.validatedQuery`.
 */
export function validateQuery<T extends object>(DtoClass: ClassConstructor<T>) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const instance = plainToInstance(DtoClass, req.query, {
      enableImplicitConversion: true,
    });
    const errors = await validate(instance, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });
    if (errors.length > 0) {
      next(new ValidationRequestError(errors));
      return;
    }
    res.locals.validatedQuery = instance;
    next();
  };
}

/**
 * Validates `req.params` against a DTO class and assigns the instance to `res.locals.validatedParams`.
 */
export function validateParams<T extends object>(DtoClass: ClassConstructor<T>) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const instance = plainToInstance(DtoClass, req.params, {
      enableImplicitConversion: true,
    });
    const errors = await validate(instance, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });
    if (errors.length > 0) {
      next(new ValidationRequestError(errors));
      return;
    }
    res.locals.validatedParams = instance;
    next();
  };
}
