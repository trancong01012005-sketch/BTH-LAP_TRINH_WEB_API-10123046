import { z } from "zod";

export const updateHanghoaSchema = z.object({
  MaLoai: z.int(),
  TenHang: z.string({message: "Tên Hàng is required"}).max(100),
  SoLuong: z.number().int().min(1, { message: "Số lượng phải lớn hơn 0" }),
  SoLuongCon: z.number().int().min(1, { message: "Số lượng còn phải lớn hơn 0" })      
});

export function validateUpdateHanghoa(data) {
  return updateHanghoaSchema.parse(data);
}
