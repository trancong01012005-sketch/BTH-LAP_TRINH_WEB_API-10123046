import express from "express";
import { getUsers } from "../controllers/userController.js";
import { getnhanvien, getnhanvientheoma, getnhanvientensdt, getnhanvientheotensdtgioitinh, getnhanvienchinhxac, themnhanvienmoi, suanhanvienn, xoanhanvienn} from "../controllers/nhanvienController.js";
import { getbook, getsachtheotensach, getsachtheotentacgia, getsachtheonxb, getsachtheonamxb} from "../controllers/bookController.js";
import { getsinhvien, getsinhvientheotensinhvien, getsinhvientheodiachi, getsinhvientren20} from "../controllers/sinhvienController.js";
const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Welcome to API route" });
});

// -----------------------users---------------------------
router.get("/users/", getUsers);
// -----------------------nhanvien---------------------------
router.get("/nhanvien/", getnhanvien); 
router.get("/nhanvien/tensdt", getnhanvientensdt);
router.get("/nhanvien/tensdtgioitinh", getnhanvientheotensdtgioitinh);
router.get("/nhanvien/timcuthe", getnhanvienchinhxac);
router.post("/nhanvien/", themnhanvienmoi);
router.put("/nhanvien/:ma", suanhanvienn);
router.delete("/nhanvien/:ma", xoanhanvienn); 
router.get("/nhanvien/:ma", getnhanvientheoma);

// -------------------------sach-------------------------------
router.get("/sach/", getbook);
router.get("/sach/tensach/:tensach", getsachtheotensach);
router.get("/sach/tacgia/:tentacgia", getsachtheotentacgia);
router.get("/sach/:nxb", getsachtheonxb);
router.get("/sach/thongkenamxb", getsachtheonamxb);
//---------------------------sinhvien----------------------------
router.get("/sinhvien/", getsinhvien);
router.get("/sinhvien/:tensv", getsinhvientheotensinhvien);
router.get("/sinhvien/:diachi", getsinhvientheodiachi);
router.get("/sinhvien/thongkesv", getsinhvientren20);

import { getAllUsers, getUserById } from "../controllers/userController.js";
import { getAllAccounts, getAccountstheotentk, taotaikhoan, suathongtin, xoataikhoan, getAccountstheomota, themtaikhoantaivitri, kiemtratk} from "../controllers/accountController.js";


router.get("/", (req, res) => {
  res.json({ message: "Welcome to API route 🚀" });
});

//-----------------------------------Nguoi dung------------------------------------
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);

//-----------------------------------Tai khoan--------------------------------------
router.get("/accounts", getAllAccounts);
router.get("/accounts/:tentk", getAccountstheotentk);
router.post("/accounts/dangnhap", kiemtratk);
router.post("/accounts/taotk", taotaikhoan);
router.put("/accounts/sua/:tentk", suathongtin);
router.delete("/accounts/xoa/:tentk", xoataikhoan);
router.get("/accounts/theomota/:mota", getAccountstheomota);
router.post("/accounts/taotheovitri/", themtaikhoantaivitri);

export default router;
