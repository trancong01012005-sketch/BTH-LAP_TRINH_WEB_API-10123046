import { bangdiemRepository } from "../repositories/bangdiem.repository.js";
import { BangdiemDTO } from "../dtos/sinhvien2s/bangdiem.dto.js";
import { logger } from "../config/logger.js";

export const BangdiemService = {
  getAllBangdiem: async () => {
    logger.info("Service: Getting all Sinhvien2s");
    const Sinhvien2s = await bangdiemRepository.getAll();
    return Sinhvien2s.map((u) => new BangdiemDTO(u));
  },

  getBangdiemByMaSV: async (MaSV) => {
    logger.info(`Service: Getting Bangdiem by MaSV ${MaSV}`);
    const bangdiem = await bangdiemRepository.getByMaSV(MaSV);

    if (!bangdiem || bangdiem.length === 0) {
      logger.warn(`Service Warning: Bangdiem ${MaSV} not found`);
      throw new Error("Bangdiem not found");
    }
    return bangdiem.map((u) => new BangdiemDTO(u));
  },
};
