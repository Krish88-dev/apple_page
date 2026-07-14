// Lovable error reporting stub
// This module provides a no-op error reporter for local development.

export function reportLovableError(
  error: Error,
  context?: Record<string, unknown>,
): void {
  // In production (Lovable platform), this would report errors.
  // Locally, we just log to the console.
  console.error("[Lovable Error]", error, context);
}
