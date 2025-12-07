import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const docgiaRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all users");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Docgia");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMADG: async (MADG) => {
    logger.info(`Repository: Fetching docgia with MADG ${MADG}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Docgia WHERE MADG = ?", [MADG]);
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getByMADG failed for MADG ${MADG}`, err);
      throw err;
    }
  },

  create: async ({ MADG, HOTEN, NGAYSINH, DIACHI, NGHENGHIEP }) => {
    logger.info(`Repository: Creating docgia ${DIACHI}`);
    try {
      const db = await pool;
      await db.query(
        "INSERT INTO Docgia (MADG, HOTEN, NGAYSINH, DIACHI, NGHENGHIEP) VALUES (?, ?, ?, ?, ?)",
        [MADG, HOTEN, NGAYSINH, DIACHI, NGHENGHIEP]
      );
      return { MADG, HOTEN, NGAYSINH, DIACHI, NGHENGHIEP};
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
  },

  update: async (MADG, { HOTEN, NGAYSINH, DIACHI, NGHENGHIEP }) => {
    logger.info(`Repository: Updating user ${MADG}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE Docgia SET HOTEN = ?, NGAYSINH = ?, DIACHI = ?, NGHENGHIEP = ?  WHERE MADG = ?",
        [HOTEN, NGAYSINH, DIACHI, NGHENGHIEP, MADG]
      );
      return { MADG, HOTEN, NGAYSINH, DIACHI, NGHENGHIEP };
    } catch (err) {
      logger.error(`Repository Error: update failed for MADG ${MADG}`, err);
      throw err;
    }
  },

  delete: async (MADG) => {
    logger.info(`Repository: Deleting docgia ${MADG}`);
    try {
      const db = await pool;
      await db.query("DELETE FROM Docgia WHERE MADG = ?", [MADG]);
      return true;
    } catch (err) {
      logger.error(`Repository Error: delete failed for MADG ${MADG}`, err);
      throw err;
    }
  },
};
