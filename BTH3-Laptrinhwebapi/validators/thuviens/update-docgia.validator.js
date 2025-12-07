import { z } from "zod";

export const updateDocgiaSchema = z.object({
  HOTEN: z.string({ message: "Họ tên is required" }).max(100),
  NGAYSINH: z.coerce.date({ message: "Ngày sinh is required" }),
  DIACHI: z.string().max(200).optional(),
  NGHENGHIEP: z.string().max(100).optional()
});

export function validateUpdateDocgia(data) {
  return updateDocgiaSchema.parse(data);
}