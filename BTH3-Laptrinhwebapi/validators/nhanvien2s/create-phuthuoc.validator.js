import { z } from "zod";

export const createPhuthuocSchema = z.object({
  MasoNV: z.string({ message: "Mã số nhân viên is required" }).max(10),
  Tencon: z.string({ message: "Tên con is required" }).max(50),
  Gioitinh: z.string().max(5).optional(),
  Ngaysinh: z.coerce.date().optional()
});

export function validateCreatePhuthuoc(data) {
  return createPhuthuocSchema.parse(data);
}