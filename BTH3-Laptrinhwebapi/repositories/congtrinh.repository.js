import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const congtrinhRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all nhanvien1s");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Congtrinh");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMACT: async (MACT) => {
    logger.info(`Repository: Fetching user with MACT ${MACT}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Congtrinh WHERE MACT = ?", [MACT]);
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getById failed for ID ${MACT}`, err);
      throw err;
    }
  },

  getByTENCT: async (TENCT) => {
    logger.info(`Repository: Fetching user with TENCT ${TENCT}`);
    try{
        const db = await pool;
        const [rows] = await db.query("SELECT * FROM Congtrinh WHERE TENCT LIKE  ?", [`%${TENCT}%`]);
        return rows;
    } catch {
        logger.error(`Repository Error: getByTENCT failed for ${TENCT}`, err);
        throw err;
    }
  },

  getByNGAYKCNAM: async (nam) => {
    logger.info(`Repository: Fetching user with nam ${nam}`);
    try{
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Congtrinh WHERE YEAR(NGAYKC) = ?", [nam]);
      return rows;
    } catch{
      logger.error(`Repository Error: getByNGAYKCNAM failed for ${nam}`, err);
      throw err;
    }
  }
};
