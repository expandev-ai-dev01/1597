import { Request, Response, NextFunction } from 'express';

/**
 * @summary
 * Handles 404 Not Found errors for undefined routes
 *
 * @function notFoundMiddleware
 * @module middleware/notFound
 *
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 * @param {NextFunction} next - Express next function
 *
 * @returns {void} Sends 404 response to client
 */
export function notFoundMiddleware(req: Request, res: Response, next: NextFunction): void {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: 'routeNotFound',
      path: req.path,
    },
    timestamp: new Date().toISOString(),
  });
}
