import { congtrinhRepository } from "../repositories/congtrinh.repository.js";
import { CongtrinhDTO } from "../dtos/nhanvien1s/congtrinh.dto.js";
import { logger } from "../config/logger.js";

export const CongtrinhService = {
  getAllCongtrinh: async () => {
    logger.info("Service: Getting all Congtrinhs");
    const congtrinhs = await congtrinhRepository.getAll();
    return congtrinhs.map((u) => new CongtrinhDTO(u));
  },

  getCongtrinhByMACT: async (MACT) => {
    logger.info(`Service: Getting Congtrinh by MACT ${MACT}`);
    const Congtrinh = await congtrinhRepository.getByMACT(MACT);

    if (!Congtrinh) {
      logger.warn(`Service Warning: Congtrinh ${MACT} not found`);
      throw new Error("Sinhvien1 not found");
    }

    return Congtrinh.map((u) => new CongtrinhDTO(u));
  },

  getCongtrinhByTENCT: async (TENCT) => {
    logger.info(`Service: Getting Congtrinh by TENCT ${TENCT}`);
    const Congtrinh = await congtrinhRepository.getByTENCT(TENCT);

    if (!Congtrinh || Congtrinh.length === 0) {
      logger.warn(`Service Warning: Congtrinh with name ${TENCT} not found`);
      throw new Error("Congtrinh not found");
    }

    return Congtrinh.map((u) => new CongtrinhDTO(u));
  },

  getCongtrinhByNAMKC: async (nam) => {
    logger.info(`Service: Getting Congtrinh by nam ${nam}`);
    const Congtrinh = await congtrinhRepository.getByNGAYKCNAM(nam);

    if(!Congtrinh || Congtrinh.length === 0){
      logger.warn(`Service Warning: Congtrinh with name ${nam} not found`);
      throw new Error("Congtrinh not found");
    }

    return Congtrinh.map((u) => new CongtrinhDTO(u));
  }
};
