import { Router } from "express";
import { userController } from "../controllers/user.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import {
  registerSchema,
  loginSchema,
} from "../validators/authens/auth.validator.js";

import { registerUser, loginUser } from "../controllers/auth.controller.js";
import { POLICIES } from "../utils/constants/policies.js";
import { authorizePolicy } from "../middlewares/policy.middleware.js";

//Controller
import { sachController } from "../controllers/sach.controller.js";
import { docgiaController } from "../controllers/docgia.controller.js";

const router = Router();

// ----------------------- AUTHENTICATION & AUTHORIZATION -------------------------------------
router.post("/register", validate(registerSchema), registerUser);
router.post("/login", validate(loginSchema), loginUser);

// ----------------------- USERS -------------------------------------
// Admin: xem tất cả users
router.get(
  "/users",
  authenticate,
  authorizePolicy(POLICIES.USER_VIEW_ALL),
  userController.getAll
);

// User hoặc Admin: xem chính mình
router.get(
  "/users/:id",
  authenticate,
  authorizePolicy(POLICIES.USER_VIEW_SELF),
  userController.getById
);

// Tạo user mới (chỉ Admin)
router.post(
  "/users",
  authenticate,
  authorizePolicy(POLICIES.USER_CREATE),
  userController.create
);

// Cập nhật user (Admin hoặc chính mình)
router.put(
  "/users/:id",
  authenticate,
  authorizePolicy(POLICIES.USER_UPDATE),
  userController.update
);

// Xóa user (chỉ Admin)
router.delete(
  "/users/:id",
  authenticate,
  authorizePolicy(POLICIES.USER_DELETE),
  userController.delete
);

//Lam voi bang sach
router.get("/sachs", authenticate, authorizePolicy(POLICIES.Sach_VIEW_ALL), sachController.getAll);
router.get("/sachs/:MASH", authenticate, authorizePolicy(POLICIES.Sach_VIEW_ONE), sachController.getByMASH);
router.post("/sach",authenticate, authorizePolicy(POLICIES.Sach_CREATE), sachController.create);
router.put("/sach/:MASH", authenticate, authorizePolicy(POLICIES.Sach_UPDATE), sachController.update);//chi admin
router.delete("/sach/:MASH", authenticate, authorizePolicy(POLICIES.Sach_DELETE),sachController.delete);//chi admin

//Lam voi bang docgia
router.get("/docgias", authenticate, authorizePolicy(POLICIES.Docgia_VIEW_ALL), docgiaController.getAll);
router.get("/docgias/:MADG", authenticate, authorizePolicy(POLICIES.Docgia_VIEW_ONE), docgiaController.getByMADG);
router.post("/docgias",authenticate, authorizePolicy(POLICIES.Docgia_CREATE), docgiaController.create);
router.put("/docgias/:MADG", authenticate, authorizePolicy(POLICIES.Docgia_UPDATE), docgiaController.update);//chi admin
router.delete("/docgias/:MADG", authenticate, authorizePolicy(POLICIES.Docgia_DELETE),docgiaController.delete);//chi admin

export default router;
