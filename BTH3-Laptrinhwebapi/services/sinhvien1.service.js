import { sinhvien1Repository } from "../repositories/sinhvien1.repository.js";
import { Sinhvien1DTO } from "../dtos/Sinhvien1s/sinhvien1.dto.js";
import { logger } from "../config/logger.js";

export const Sinhvien1Service = {
  getAllSinhvien1s: async () => {
    logger.info("Service: Getting all Sinhvien1s");
    const Sinhvien1s = await sinhvien1Repository.getAll();
    return Sinhvien1s.map((u) => new Sinhvien1DTO(u));
  },

  getSinhvien1ByMASV: async (MASV) => {
    logger.info(`Service: Getting Sinhvien1 by ID ${MASV}`);
    const Sinhvien1 = await sinhvien1Repository.getByMASV(MASV);

    if (!Sinhvien1) {
      logger.warn(`Service Warning: Sinhvien1 ${MASV} not found`);
      throw new Error("Sinhvien1 not found");
    }

    return Sinhvien1.map((u) => new Sinhvien1DTO(u));
  },
};
