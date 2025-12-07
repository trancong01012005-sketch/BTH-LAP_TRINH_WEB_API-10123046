import { z } from "zod";

export const updatePhuthuocSchema = z.object({
  Tencon: z.string({ message: "Tên con is required" }).max(50),
  Gioitinh: z.string().max(5).optional(),
  Ngaysinh: z.coerce.date().optional()
});

export function validateUpdatePhuthuoc(data) {
  return updatePhuthuocSchema.parse(data);
}