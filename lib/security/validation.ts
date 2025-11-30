import { z } from "zod";

// File upload validation
export const fileUploadSchema = z.object({
  filename: z.string().min(1).max(255),
  mimetype: z.string().refine(
    (type) => {
      const allowedTypes = [
        "application/pdf",
        "image/jpeg",
        "image/png",
        "image/jpg",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain",
      ];
      return allowedTypes.includes(type);
    },
    { message: "File type not allowed" }
  ),
  size: z.number().max(10 * 1024 * 1024), // 10MB max
});

// Input sanitization
export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, "") // Remove potential HTML tags
    .replace(/javascript:/gi, "") // Remove javascript: protocol
    .replace(/on\w+=/gi, ""); // Remove event handlers
}

// SQL injection prevention (for manual queries - Supabase handles this, but good to have)
export function sanitizeSQL(input: string): string {
  return input.replace(/['";\\]/g, "");
}

// XSS prevention
export function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Validate email
export const emailSchema = z.string().email().max(255);

// Validate UUID
export const uuidSchema = z.string().uuid();

// Validate pagination params
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).max(1000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
});

// Validate search query
export const searchSchema = z.object({
  search: z.string().max(255).optional(),
});

// Common validation schemas
export const idParamSchema = z.object({
  id: uuidSchema,
});

