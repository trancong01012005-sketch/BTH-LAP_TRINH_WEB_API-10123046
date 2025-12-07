import { docgiaRepository } from "../repositories/docgia.repository.js";
import { DocgiaDTO } from "../dtos/thuviens/docgia.dto.js";
import { logger } from "../config/logger.js";

export const docgiaService = {
  getAllDocgia: async () => {
    logger.info("Service: Getting all thuviens");
    const docgia = await docgiaRepository.getAll();
    return docgia.map((u) => new DocgiaDTO(u));
  },

  getDocgiaByMADG: async (MADG) => {
    logger.info(`Service: Getting docgia by MADG ${MADG}`);
    const docgia = await docgiaRepository.getByMADG(MADG);

    if (!docgia) {
      logger.warn(`Service Warning: Docgia ${MADG} not found`);
      throw new Error("Docgia not found");
    }

    return docgia.map((u) => new DocgiaDTO(u));
  },

  createDocgia: async (dto) => {
    logger.info(`Service: Creating new docgia ${dto.DIACHI}`);
    const created = await docgiaRepository.create(dto);
    return new DocgiaDTO(created);
  },

  updateDocgia: async (MADG, dto) => {
    logger.info(`Service: Updating user ${MADG}`);

    const existing = await docgiaRepository.getByMADG(MADG);
    if (!existing) {
      logger.warn(`Service Warning: Cannot update. Docgia ${MADG} not found`);
      throw new Error("Docgia not found");
    }

    const updated = await docgiaRepository.update(MADG, dto);
    return new DocgiaDTO(updated);
  },

  deleteDocgia: async (MADG) => {
    logger.info(`Service: Deleting docgia ${MADG}`);

    const existing = await docgiaRepository.getByMADG(MADG);
    if (!existing) {
      logger.warn(`Service Warning: Cannot delete. Docgia ${MADG} not found`);
      throw new Error("Docgia not found");
    }

    await docgiaRepository.delete(MADG);
    return { message: "Docgia deleted successfully" };
  },
};
