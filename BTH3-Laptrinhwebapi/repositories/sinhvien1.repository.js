import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const sinhvien1Repository = {
  getAll: async () => {
    logger.info("Repository: Fetching all sinhvien1s");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM SinhVien");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMASV: async (MASV) => {
    logger.info(`Repository: Fetching user with MASV ${MASV}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM SinhVien WHERE MASV = ?", [MASV]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getById failed for ID ${MASV}`, err);
      throw err;
    }
  },
};
