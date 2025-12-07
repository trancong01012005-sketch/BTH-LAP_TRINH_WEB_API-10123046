import { z } from "zod";

export const updateGiabanSchema = z.object({
  MaHang: z.int(),
  Gia: z.coerce.number().positive({message: "Giá phải lơn hơn 0"}),
  DVTinh: z.string({message: "Đơn vị tính is required"}),
  NgayBD: z.coerce.date({message: "Ngay bat dau khong hop le"}),
  NgayKT: z.coerce.date({message: "Ngay ket thuc khong hop le"})
}).refine((data) => data.NgayKT >= data.NgayBD, {message: "Ngay KT > Ngay BD", path: ["NgayKT"]});

export function validateUpdateGiaban(data) {
  return updateGiabanSchema.parse(data);
}

