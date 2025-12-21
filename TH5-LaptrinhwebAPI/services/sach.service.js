import { sachRepository } from "../repositories/sach.repository.js";
import { SachDTO } from "../dtos/thuviens/sach.dto.js";
import { logger } from "../config/logger.js";

export const sachService = {
  getAllSach: async () => {
    logger.info("Service: Getting all sach");
    const sach = await sachRepository.getAll();
    return sach.map((s) => new SachDTO(s));
  },

  getSachByMASH: async (MASH) => {
    logger.info(`Service: Getting sach by MASH ${MASH}`);
    const sach = await sachRepository.getByMASH(MASH);

    if (!sach) {
      logger.warn(`Service Warning: Sach ${MASH} not found`);
      throw new Error("Sach not found");
    }

    return new SachDTO(sach);
  },

  createSach: async (dto) => {
    logger.info(`Service: Creating new sach ${dto.TENSACH}`);
    const created = await sachRepository.create(dto);
    return new SachDTO(created);
  },

  updateSach: async (MASH, dto) => {
    logger.info(`Service: Updating sach ${MASH}`);

    const existing = await sachRepository.getByMASH(MASH);
    if (!existing) {
      logger.warn(`Service Warning: Cannot update. Sach ${MASH} not found`);
      throw new Error("Sach not found");
    }

    const updated = await sachRepository.update(MASH, dto);
    return new SachDTO(updated);
  },

  deleteSach: async (MASH) => {
    logger.info(`Service: Deleting sach ${MASH}`);

    const existing = await sachRepository.getByMASH(MASH);
    if (!existing) {
      logger.warn(`Service Warning: Cannot delete. Sach ${MASH} not found`);
      throw new Error("Sach not found");
    }

    await sachRepository.delete(MASH);
    return { message: "Sach deleted successfully" };
  },
};