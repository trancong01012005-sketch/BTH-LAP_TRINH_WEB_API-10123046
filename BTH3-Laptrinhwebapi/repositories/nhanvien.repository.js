// repositories/nhanvien.repository.js
import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const nhanvienRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all nhanvien");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM NHANVIEN");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMasoNV: async (MasoNV) => {
    logger.info(`Repository: Fetching nhanvien with MasoNV ${MasoNV}`);
    try {
      const db = await pool;
      const [rows] = await db.query(
        "SELECT * FROM NHANVIEN WHERE MasoNV = ?",
        [MasoNV]
      );
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getById failed for MasoNV ${MasoNV}`, err);
      throw err;
    }
  },

  create: async ({ MasoNV, Hodem, Ten, Ngaysinh, DiaChi, Luong, Gioitinh, MasoNGS, MasoDV }) => {
    logger.info(`Repository: Creating nhanvien ${Ten}`);
    try {
      const db = await pool;
      await db.query(
        "INSERT INTO NHANVIEN (MasoNV, Hodem, Ten, Ngaysinh, DiaChi, Luong, Gioitinh, MasoNGS, MasoDV) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [MasoNV, Hodem, Ten, Ngaysinh, DiaChi, Luong, Gioitinh, MasoNGS, MasoDV]
      );
      return { MasoNV, Hodem, Ten, Ngaysinh, DiaChi, Luong, Gioitinh, MasoNGS, MasoDV };
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
  },

  update: async (MasoNV, { Hodem, Ten, Ngaysinh, DiaChi, Luong, Gioitinh, MasoNGS, MasoDV }) => {
    logger.info(`Repository: Updating nhanvien ${MasoNV}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE NHANVIEN SET Hodem = ?, Ten = ?, Ngaysinh = ?, DiaChi = ?, Luong = ?, Gioitinh = ?, MasoNGS = ?, MasoDV = ? WHERE MasoNV = ?",
        [Hodem, Ten, Ngaysinh, DiaChi, Luong, Gioitinh, MasoNGS, MasoDV, MasoNV]
      );
      return { MasoNV, Hodem, Ten, Ngaysinh, DiaChi, Luong, Gioitinh, MasoNGS, MasoDV };
    } catch (err) {
      logger.error(`Repository Error: update failed for MasoNV ${MasoNV}`, err);
      throw err;
    }
  },

  delete: async (MasoNV) => {
    logger.info(`Repository: Deleting nhanvien ${MasoNV}`);
    try {
      const db = await pool;
      await db.query("DELETE FROM NHANVIEN WHERE MasoNV = ?", [MasoNV]);
      return true;
    } catch (err) {
      logger.error(`Repository Error: delete failed for MasoNV ${MasoNV}`, err);
      throw err;
    }
  },
};