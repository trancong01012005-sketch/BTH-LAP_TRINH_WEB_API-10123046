import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const bangdiemRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all sinhvien2s");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM BangDiem");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMaSV: async (MaSV) => {
    logger.info(`Repository: Fetching user with MASV ${MaSV}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM BangDiem WHERE MaSV = ?", [MaSV]);
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getById failed for MaSV ${MaSV}`, err);
      throw err;
    }
  },
};
