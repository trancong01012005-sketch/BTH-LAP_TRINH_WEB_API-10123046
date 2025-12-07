import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const giabanRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all giaban");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM GiaBan");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMaGB: async ( MaGB) => {
    logger.info(`Repository: Fetching giaban with  MaGB ${MaGB}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM GiaBan WHERE MaGB = ?", [MaGB]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMaHang failed for MaHang ${MaGB}`, err);
      throw err;
    }
  },

  getByMaHang: async ( MaHang) => {
    logger.info(`Repository: Fetching giaban with  MaGB ${MaHang}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM GiaBan WHERE MaHang = ?", [MaHang]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMaHang failed for MaHang ${MaHang}`, err);
      throw err;
    }
  },

  getByMaHangNgay: async (MaHang) => {
    logger.info("Repository: Fetching giaban");
    try {
      const db = await pool;
    const [rows] = await db.query("SELECT * FROM GiaBan WHERE MaHang = ? AND NgayBD <= CURDATE() AND (NgayKT IS NULL OR NgayKT >= CURDATE())", [MaHang]);
    return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getGiabanByMaHangByNgay failed `, err);
      throw err;
    }
  },

  getByNgayTrongKhoangGia: async (giamin, giamax) => {
    logger.info("Repository: Fetching giaban");
    try {
      const db = await pool;
    const [rows] = await db.query("SELECT * FROM GiaBan WHERE Gia BETWEEN ? AND ? AND NgayBD <= CURDATE() AND (NgayKT IS NULL OR NgayKT >= CURDATE())", [giamin, giamax]);
    return rows;
    } catch (err) {
      logger.error(`Repository Error: getGiabanByNgayTrongKhoang failed `, err);
      throw err;
    }
  },

  create: async ({ MaGB, MaHang, Gia, DVTinh, NgayBD, NgayKT }) => {
    logger.info(`Repository: Creating hanghoa ${MaHang}`);
    try {
      const db = await pool;
      await db.query("INSERT INTO giaban (MaGB, MaHang, Gia, DVTinh, NgayBD, NgayKT) VALUES (?, ?, ?, ?, ?, ?)",[MaGB, MaHang, Gia, DVTinh, NgayBD, NgayKT]);
      return {MaGB, MaHang, Gia, DVTinh, NgayBD, NgayKT};
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
  },

  update: async (MaGB, { MaHang, Gia, DVTinh, NgayBD, NgayKT }) => {
    logger.info(`Repository: Updating hanghoa ${MaGB}`);
    try {
      const db = await pool;
      await db.query("UPDATE giaban SET MaHang = ?, Gia = ?, DVTinh = ?, NgayBD = ?, NgayKT = ? WHERE MaGB = ?",[MaHang, Gia, DVTinh, NgayBD, NgayKT, MaGB]);
      return { MaHang, Gia, DVTinh, NgayBD, NgayKT };
    } catch (err) {
      logger.error(`Repository Error: update failed for MaHang ${MaGB}`, err);
      throw err;
    }
  },

  delete: async ( MaGB) => {
    logger.info(`Repository: Deleting giaban ${ MaGB}`);
    try {
      const db = await pool;
      await db.query("DELETE FROM giaban WHERE MaGB = ?", [MaGB]);
      return true;
    } catch (err) {
      logger.error(`Repository Error: delete failed for MaGB ${MaGB}`, err);
      throw err;
    }
  },
};
