import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const sachRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all sach");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Sach");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMASH: async (MASH) => {
    logger.info(`Repository: Fetching sach with MASH ${MASH}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Sach WHERE MASH = ?", [MASH]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getById failed for MASH ${MASH}`, err);
      throw err;
    }
  },

  create: async ({ MASH, TENSACH, TACGIA, NHAXB, NAMXB }) => {
    logger.info(`Repository: Creating sach ${TENSACH}`);
    try {
      const db = await pool;
      await db.query(
        "INSERT INTO Sach (MASH, TENSACH, TACGIA, NHAXB, NAMXB) VALUES (?, ?, ?, ?, ?)",
        [MASH, TENSACH, TACGIA, NHAXB, NAMXB]
      );
      return { MASH, TENSACH, TACGIA, NHAXB, NAMXB };
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
  },

  update: async (MASH, { TENSACH, TACGIA, NHAXB, NAMXB }) => {
    logger.info(`Repository: Updating sach ${MASH}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE Sach SET TENSACH = ?, TACGIA = ?, NHAXB = ?, NAMXB = ? WHERE MASH = ?",
        [TENSACH, TACGIA, NHAXB, NAMXB, MASH]
      );
      return { MASH, TENSACH, TACGIA, NHAXB, NAMXB };
    } catch (err) {
      logger.error(`Repository Error: update failed for MASH ${MASH}`, err);
      throw err;
    }
  },

  delete: async (MASH) => {
    logger.info(`Repository: Deleting sach ${MASH}`);
    try {
      const db = await pool;
      await db.query("DELETE FROM Sach WHERE MASH = ?", [MASH]);
      return true;
    } catch (err) {
      logger.error(`Repository Error: delete failed for MASH ${MASH}`, err);
      throw err;
    }
  },
};