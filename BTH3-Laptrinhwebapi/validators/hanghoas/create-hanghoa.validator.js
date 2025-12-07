import { z } from "zod";

export const createHanghoaSchema = z.object({
  MaHang: z.number({message: "Mã Hàng is required" }),
  MaLoai: z.int(),
  TenHang: z.string({message: "Tên Hàng is required"}).max(100),
  SoLuong: z.number().int().min(1, { message: "Số lượng phải lớn hơn 0" }),
  SoLuongCon: z.number().int().min(1, { message: "Số lượng còn phải lớn hơn 0" })     
});

export function validateCreateHanghoa(data) {
  return createHanghoaSchema.parse(data);
}
