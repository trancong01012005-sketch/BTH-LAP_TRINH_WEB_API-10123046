import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const hanghoaRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all hanghoa");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM hanghoa");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMaloai: async (MaLoai) => {
    logger.info(`Repository: Fetching hanghoa with MaLoai ${MaLoai}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM hanghoa WHERE MaLoai = ?", [MaLoai]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMaLoai failed for MaLoai ${MaLoai}`, err);
      throw err;
    }
  },

  getByMahang: async (MaHang) => {
    logger.info(`Repository: Fetching hanghoa with MaHang ${MaHang}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM hanghoa WHERE MaHang = ?", [MaHang]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMaHang failed for MaHang ${MaHang}`, err);
      throw err;
    }
  },

  getByTenLoai: async (TenLoai) => {
    logger.info(`Repository: Fetching user with TenLoai ${TenLoai}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT h. *  FROM hanghoa h INNER JOIN LoaiHang l On h.MaLoai = l.MaLoai WHERE l.TenLoai = ?", [TenLoai]);
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getByTenLoai failed for TenLoai ${TenLoai}`, err);
      throw err;
    }
  },

  getByHanghoaithon5: async (SoLuongCon) => {
    logger.info(`Repository: Fetching hanghoa with SoLuongCon less than ${SoLuongCon}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM hanghoa WHERE SoLuongCon < ?", [SoLuongCon]);
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getByHanghoaithon5 failed for SoLuongCon ${SoLuongCon}`, err);
      throw err;
    }
  },

  //Lấy toàn bộ thông tin HangHoa và giá bán hiện tại (theo mã hàng)
   getByHanghoaTong: async (MaHang) => {
    logger.info(`Repository: Fetching complete hanghoa info with MaHang ${MaHang}`);
    try {
      const db = await pool;
      const [rows] = await db.query(
        `SELECT h.MaHang, h.TenHang, h.MaLoai,l.TenLoai, h.SoLuong, h.SoLuongCon, gb.Gia, gb.DVTinh, gb.NgayBD, gb.NgayKT FROM hanghoa h 
        INNER JOIN LoaiHang l ON h.MaLoai = l.MaLoai
        INNER JOIN GiaBan gb ON h.MaHang = gb.MaHang 
        WHERE h.MaHang = ? `,
        [MaHang]
      );
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByHanghoaTong failed for MaHang ${MaHang}`, err);
      throw err;
    }
  },

  create: async ({ MaHang, MaLoai, TenHang, SoLuong, SoLuongCon }) => {
    logger.info(`Repository: Creating hanghoa ${TenHang}`);
    try {
      const db = await pool;
      await db.query("INSERT INTO hanghoa (MaLoai, MaHang, TenHang, SoLuong, SoLuongCon) VALUES (?, ?, ?, ?, ?)",[MaLoai, MaHang, TenHang, SoLuong, SoLuongCon]);
      return { MaLoai, MaHang, TenHang, SoLuong, SoLuongCon };
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
  },

  update: async (MaHang, { MaLoai, TenHang, SoLuong, SoLuongCon }) => {
    logger.info(`Repository: Updating hanghoa ${MaHang}`);
    try {
      const db = await pool;
      await db.query("UPDATE hanghoa SET MaLoai = ?, TenHang = ?, SoLuong = ?, SoLuongCon = ? WHERE MaHang = ?",[MaLoai, TenHang, SoLuong, SoLuongCon, MaHang]);
      return { MaLoai, TenHang, SoLuong, SoLuongCon };
    } catch (err) {
      logger.error(`Repository Error: update failed for MaHang ${MaHang}`, err);
      throw err;
    }
  },

  delete: async (MaHang) => {
    logger.info(`Repository: Deleting hanghoa ${MaHang}`);
    try {
      const db = await pool;
      await db.query("DELETE FROM hanghoa WHERE MaHang = ?", [MaHang]);
      return true;
    } catch (err) {
      logger.error(`Repository Error: delete failed for MaHang ${MaHang}`, err);
      throw err;
    }
  },
};
