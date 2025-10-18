// Shared types
export interface Context {
  // Correlation ID for logs and tracing
  correlationId: string;
  // Authenticated user (optional)
  userId?: string;
  // Any additional metadata
  meta?: Record<string, unknown>;
}
