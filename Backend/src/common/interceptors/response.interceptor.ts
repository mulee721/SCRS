import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  success: boolean;
  data: T;
  message?: string;
}

/**
 * Fields that must NEVER appear in any API response.
 */
const SENSITIVE_FIELDS = new Set(['password', 'refreshTokens', '__v']);

/**
 * Strip sensitive fields from the serialised payload.
 *
 * Strategy: serialise to a plain JSON value first (which breaks all Mongoose
 * circular references), then do a single iterative walk — no recursion, so
 * there is no risk of a stack overflow regardless of response depth.
 */
function stripSensitiveFields(value: unknown): unknown {
  // 1. Convert to a plain, cycle-free value via JSON round-trip.
  //    toJSON / replacer handles Mongoose documents, Dates, etc.
  let plain: unknown;
  try {
    plain = JSON.parse(JSON.stringify(value));
  } catch {
    // If it can't be serialised at all, return as-is — the framework will
    // handle the serialisation error itself.
    return value;
  }

  // 2. Iterative BFS/DFS to remove sensitive keys from every object node.
  const queue: unknown[] = [plain];
  while (queue.length > 0) {
    const node = queue.pop();
    if (Array.isArray(node)) {
      for (const item of node) queue.push(item);
    } else if (node !== null && typeof node === 'object') {
      const obj = node as Record<string, unknown>;
      for (const key of SENSITIVE_FIELDS) {
        delete obj[key];
      }
      for (const child of Object.values(obj)) {
        if (child !== null && typeof child === 'object') {
          queue.push(child);
        }
      }
    }
  }

  return plain;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    return next.handle().pipe(
      map((data) => {
        // Sanitise first — remove any accidentally-leaked sensitive fields
        const sanitised = stripSensitiveFields(data) as typeof data;

        // If the service already built a { success, ... } envelope, return it
        if ((sanitised as any)?.success !== undefined) {
          return sanitised as Response<T>;
        }

        // Paginated response
        if ((sanitised as any)?.data && (sanitised as any)?.pagination) {
          return {
            success:    true,
            data:       (sanitised as any).data,
            pagination: (sanitised as any).pagination,
          } as any;
        }

        // Standard wrapper
        return {
          success: true,
          data:    sanitised,
          message: 'Operation successful',
        };
      }),
    );
  }
}
