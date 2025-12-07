import { z } from "zod";

export const createGiabanSchema = z.object({
  MaGB: z.number({message: "Mã giaban is required" }),
  MaHang: z.int(),
  Gia: z.coerce.number().positive({message: "Giá phải lơn hơn 0"}),
  DVTinh: z.string({message: "Đơn vị tính is required"}),
  NgayBD: z.coerce.date({message: "Ngay bat dau khong hop le"}),
  NgayKT: z.coerce.date({message: "Ngay ket thuc khong hop le"})
}).refine((data) => data.NgayKT >= data.NgayBD, {message: "Ngay KT > Ngay BD", path: ["NgayKT"]});

export function validateCreateGiaban(data) {
  return createGiabanSchema.parse(data);
}
