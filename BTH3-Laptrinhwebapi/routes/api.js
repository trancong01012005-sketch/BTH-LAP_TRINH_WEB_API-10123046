import { Router } from "express";
import { userController } from "../controllers/user.controller.js";
import { hanghoaController } from "../controllers/hanghoa.controller.js";
import { giabanController } from "../controllers/giaban.controller.js";
import { sinhvien1Controller } from "../controllers/sinhvien1.controller.js";
import { bangdiemController } from "../controllers/bangdiem.controller.js";
import { congtrinhController } from "../controllers/congtrinh.controller.js";
import { docgiaController } from "../controllers/docgia.controller.js";
import { sachController } from "../controllers/sach.controller.js";
import { nhanvienController } from "../controllers/nhanvien.controller.js";
import { phuthuocController } from "../controllers/phuthuoc.controller.js";


const router = Router();
//Nguoi dung
router.get("/users", userController.getAll);
router.get("/users/:id", userController.getById);
router.post("/users", userController.create);
router.put("/users/:id", userController.update);
router.delete("/users/:id", userController.delete);
//Hang hoa
router.get("/hanghoa/TenLoai/:TenLoai", hanghoaController.getByTenLoai);
router.get("/hanghoa/SoLuongCon/:SoLuongCon", hanghoaController.getBySoLuongCon);
router.get("/hanghoa/tongthe/:MaHang", hanghoaController.getHanghoaTong);
router.get("/hanghoa", hanghoaController.getAll);
router.get("/hanghoa/:MaLoai", hanghoaController.getByMaLoai);
router.post("/hanghoa", hanghoaController.create);
router.put("/hanghoa/:MaHang", hanghoaController.update);
router.delete("/hanghoa/:MaHang", hanghoaController.delete);

//Gia ban
router.get("/giaban/MaHangNgay/:MaHang", giabanController.getByMaHangNgay);
router.get("/giaban/Ngaygiaban/:giamin/:giamax", giabanController.getByNgayKhoangGia);
router.get("/giaban", giabanController.getAll);
router.get("/giaban/:MaHang", giabanController.getByMaHang);
router.post("/giaban", giabanController.create);
router.put("/giaban/:MaGB", giabanController.update);
router.delete("/giaban/:MaGB", giabanController.delete);

//Sinhvien1 - lam viec vs bang sinh vien
router.get("/sinhvien1", sinhvien1Controller.getAll);
router.get("/sinhvien1/:MASV", sinhvien1Controller.getByMASV);

//Sinh vien 2 - lam viec voi bang bang diem
router.get("/bangdiem", bangdiemController.getAll);
router.get("/bangdiem/:MaSV", bangdiemController.getByMaSV);

//Nhan vien 1 - lam viec voi bang con trinh
router.get("/congtrinh", congtrinhController.getAll);
router.get("/congtrinh/:MACT", congtrinhController.getByMACT);
router.get("/congtrinh/tenct/:TENCT", congtrinhController.getByTENCT);
router.get("/congtrinh/namkc/:nam", congtrinhController.getByNAMKCCT);

//Thu vien
//---bang doc gia
router.get("/docgia", docgiaController.getAll);
router.get("/docgia/:MADG", docgiaController.getByMADG);
router.post("/docgia/",docgiaController.create);
router.put("/docgia/:MADG", docgiaController.update);
router.delete("/docgia/:MADG",docgiaController.delete);
//--bang sach
router.get("/sach", sachController.getAll);
router.get("/sach/:MASH", sachController.getByMASH);
router.post("/sach", sachController.create);
router.put("/sach/:MASH", sachController.update);
router.delete("/sach/:MASH", sachController.delete);

//Nhan vien 2
//--Bang Nhan vien
router.get("/nhanvien", nhanvienController.getAll);
router.get("/nhanvien/:MasoNV", nhanvienController.getByMasoNV);
router.post("/nhanvien", nhanvienController.create);
router.put("/nhanvien/:MasoNV", nhanvienController.update);
router.delete("/nhanvien/:MasoNV", nhanvienController.delete);
//--Bang phu thuoc
router.get("/phuthuoc", phuthuocController.getAll);
router.get("/phuthuoc/:MasoNV", phuthuocController.getPhuthuocByMasoNV);
router.post("/phuthuoc", phuthuocController.create);
router.put("/phuthuoc/:MasoNV", phuthuocController.update);
router.delete("/phuthuoc/:MasoNV", phuthuocController.delete);

export default router;
