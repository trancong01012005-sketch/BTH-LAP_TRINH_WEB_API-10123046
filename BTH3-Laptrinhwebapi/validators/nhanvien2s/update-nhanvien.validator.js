import { z } from "zod";

export const updateNhanvienSchema = z.object({
  Hodem: z.string().max(50).optional(),
  Ten: z.string({ message: "Tên is required" }).max(50),
  Ngaysinh: z.coerce.date().optional(),
  DiaChi: z.string().max(200).optional(),
  Luong: z.number().nonnegative().optional(),
  Gioitinh: z.string().max(5).optional(),
  MasoNGS: z.string().max(10).optional(),
  MasoDV: z.string().max(10).optional()
});

export function validateUpdateNhanvien(data) {
  return updateNhanvienSchema.parse(data);
}