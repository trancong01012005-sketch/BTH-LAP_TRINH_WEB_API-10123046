import { CongtrinhService } from "../services/congtrinh.service.js";
import { logger } from "../config/logger.js";

export const congtrinhController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /nhanvien1s");
      const congtrinhs = await CongtrinhService.getAllCongtrinh();
      res.json(congtrinhs);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByMACT: async (req, res) => {
    const MACT = req.params.MACT;
    logger.info(`Controller: GET /nhanvien1s/MACT/${MACT}`);

    try {
      const congtrinh = await CongtrinhService.getCongtrinhByMACT(MACT);
      res.json(congtrinh);
    } catch (err) {
      logger.error(`Controller Error: getByMACT failed (${MACT})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  getByTENCT: async (req, res) => {
    const TENCT = req.params.TENCT;
    logger.info(`Controller: GET /nhanvien1s/TENCT/${TENCT}`);

    try {
      const congtrinh = await CongtrinhService.getCongtrinhByTENCT(TENCT);
      res.json(congtrinh);
    } catch (err) {
      logger.error(`Controller Error: getByTENCT failed (${TENCT})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  getByNAMKCCT: async (req, res) => {
    const nam = req.params.nam;
    logger.info(`Controller: GET /nhanvien1s/nam/${nam}`);

    try {
      const congtrinh = await CongtrinhService.getCongtrinhByNAMKC(nam);
      res.json(congtrinh);
    } catch (err) {
      logger.error(`Controller Error: getByNAMKCCT failed (${nam})`, err);
      res.status(404).json({ message: err.message });
    }
  }
};