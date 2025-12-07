import { z } from "zod";

export const createDocgiaSchema = z.object({
  MADG: z.string({ message: "Mã độc giả is required" }).max(10),
  HOTEN: z.string({ message: "Họ tên is required" }).max(100),
  NGAYSINH: z.coerce.date({ message: "Ngày sinh is required" }),
  DIACHI: z.string().max(200).optional(),
  NGHENGHIEP: z.string().max(100).optional()
});

export function validateCreateDocgia(data) {
  return createDocgiaSchema.parse(data);
}