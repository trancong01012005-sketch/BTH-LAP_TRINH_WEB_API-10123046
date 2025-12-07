import { z } from "zod";

export const createNhanvienSchema = z.object({
  MasoNV: z.string({ message: "Mã số nhân viên is required" }).max(10),
  Hodem: z.string().max(50).optional(),
  Ten: z.string({ message: "Tên is required" }).max(50),
  Ngaysinh: z.coerce.date().optional(),
  DiaChi: z.string().max(200).optional(),
  Luong: z.number().nonnegative().optional(),
  Gioitinh: z.string().max(5).optional(),
  MasoNGS: z.string().max(10).optional(), // Mã số người giám sát
  MasoDV: z.string().max(10).optional()   // Mã số đơn vị
});

export function validateCreateNhanvien(data) {
  return createNhanvienSchema.parse(data);
}
