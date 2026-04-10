export {};

declare global {
  namespace Express {
    interface Locals {
      validatedBody?: unknown;
      validatedQuery?: unknown;
      validatedParams?: unknown;
    }
  }
}
