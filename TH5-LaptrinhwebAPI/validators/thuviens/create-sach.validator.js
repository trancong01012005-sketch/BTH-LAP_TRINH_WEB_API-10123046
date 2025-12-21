import { z } from "zod";

export const createSachSchema = z.object({
  MASH: z.string({ message: "Mã sách is required" }).max(10),
  TENSACH: z.string({ message: "Tên sách is required" }).max(200),
  TACGIA: z.string().max(100).optional(),
  NHAXB: z.string().max(100).optional(),
  NAMXB: z.number().int().min(1000).max(new Date().getFullYear()).optional()
});

export function validateCreateSach(data) {
  return createSachSchema.parse(data);
}