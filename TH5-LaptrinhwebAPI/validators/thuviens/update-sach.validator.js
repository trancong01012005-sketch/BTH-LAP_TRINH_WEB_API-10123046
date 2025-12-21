import { z } from "zod";

export const updateSachSchema = z.object({
  TENSACH: z.string({ message: "Tên sách is required" }).max(200),
  TACGIA: z.string().max(100).optional(),
  NHAXB: z.string().max(100).optional(),
  NAMXB: z.number().int().min(1000).max(new Date().getFullYear()).optional()
});

export function validateUpdateSach(data) {
  return updateSachSchema.parse(data);
}