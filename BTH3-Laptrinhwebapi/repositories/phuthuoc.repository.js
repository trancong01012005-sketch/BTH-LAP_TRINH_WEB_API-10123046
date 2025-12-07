import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const phuthuocRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all phuthuoc");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM PHUTHUOC");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMasoNV: async (MasoNV) => {
    logger.info(`Repository: Fetching phuthuoc for nhanvien ${MasoNV}`);
    try {
      const db = await pool;
      const [rows] = await db.query(
        "SELECT * FROM PHUTHUOC WHERE MasoNV = ?",
        [MasoNV]
      );
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getByMasoNV failed for ${MasoNV}`, err);
      throw err;
    }
  },

  create: async ({ MasoNV, Tencon, Gioitinh, Ngaysinh }) => {
    logger.info(`Repository: Creating phuthuoc ${Tencon} for ${MasoNV}`);
    try {
      const db = await pool;
      await db.query(
        "INSERT INTO PHUTHUOC (MasoNV, Tencon, Gioitinh, Ngaysinh) VALUES (?, ?, ?, ?)",
        [MasoNV, Tencon, Gioitinh, Ngaysinh]
      );
      return { MasoNV, Tencon, Gioitinh, Ngaysinh };
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
  },

  update: async (MasoNV, { Gioitinh, Ngaysinh }) => {
    logger.info(`Repository: Updating phuthuoc for ${MasoNV}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE PHUTHUOC SET Gioitinh = ?, Ngaysinh = ? WHERE MasoNV = ?",
        [Gioitinh, Ngaysinh, MasoNV]
      );
      return { MasoNV, Gioitinh, Ngaysinh };
    } catch (err) {
      logger.error(`Repository Error: update failed for ${MasoNV}`, err);
      throw err;
    }
  },

  delete: async (MasoNV) => {
    logger.info(`Repository: Deleting phuthuoc for ${MasoNV}`);
    try {
      const db = await pool;
      await db.query(
        "DELETE FROM PHUTHUOC WHERE MasoNV = ?",
        [MasoNV]
      );
      return true;
    } catch (err) {
      logger.error(`Repository Error: delete failed for ${MasoNV}`, err);
      throw err;
    }
  },
};