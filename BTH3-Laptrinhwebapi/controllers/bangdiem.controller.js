import { BangdiemService } from "../services/bangdiem.service.js";
import { logger } from "../config/logger.js";

export const bangdiemController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /sinhvien2s");
      const sinhvien2s = await BangdiemService.getAllBangdiem();
      res.json(sinhvien2s);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByMaSV: async (req, res) => {
    const MaSV = req.params.MaSV;
    logger.info(`Controller: GET /sinhvien2s/${MaSV}`);

    try {
      const bangdiem = await BangdiemService.getBangdiemByMaSV(MaSV);
      res.json(bangdiem);
    } catch (err) {
      logger.error(`Controller Error: getById failed (${MaSV})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};


