import { Sinhvien1Service } from "../services/sinhvien1.service.js";
import { logger } from "../config/logger.js";

export const sinhvien1Controller = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /sinhvien1s");
      const sinhvien1s = await Sinhvien1Service.getAllSinhvien1s();
      res.json(sinhvien1s);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByMASV: async (req, res) => {
    const MASV = req.params.MASV;
    logger.info(`Controller: GET /sinhvien1s/${MASV}`);

    try {
      const sinhvien1 = await Sinhvien1Service.getSinhvien1ByMASV(MASV);
      res.json(sinhvien1);
    } catch (err) {
      logger.error(`Controller Error: getById failed (${MASV})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};

