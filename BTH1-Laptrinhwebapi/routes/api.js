import express from "express";
import { getAllUsers, getUserById } from "../controllers/userController.js";
import { getAllAccounts, getAccountstheotentk, taotaikhoan, suathongtin, xoataikhoan, getAccountstheomota, themtaikhoantaivitri, kiemtratk} from "../controllers/accountController.js";

const router = express.Router();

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
