import { phuthuocRepository } from "../repositories/phuthuoc.repository.js";
import { PhuthuocDTO } from "../dtos/nhanvien2s/phuthuoc.dto.js";
import { logger } from "../config/logger.js";

export const phuthuocService = {
  getAllPhuthuoc: async () => {
    logger.info("Service: Getting all phuthuoc");
    const phuthuoc = await phuthuocRepository.getAll();
    return phuthuoc.map((pt) => new PhuthuocDTO(pt));
  },

  getPhuthuocByMasoNV: async (MasoNV) => {
    logger.info(`Service: Getting phuthuoc for nhanvien ${MasoNV}`);
    const phuthuoc = await phuthuocRepository.getByMasoNV(MasoNV);
    return phuthuoc.map((pt) => new PhuthuocDTO(pt));
  },

  createPhuthuoc: async (dto) => {
    logger.info(`Service: Creating new phuthuoc ${dto.Tencon}`);
    const created = await phuthuocRepository.create(dto);
    return new PhuthuocDTO(created);
  },

  updatePhuthuoc: async (MasoNV, dto) => {
    logger.info(`Service: Updating phuthuoc for ${MasoNV}`);

    const existing = await phuthuocRepository.getByMasoNV(MasoNV);
    if (!existing || existing.length === 0) {
      logger.warn(`Service Warning: Cannot update. Phuthuoc for ${MasoNV} not found`);
      throw new Error("Phuthuoc not found");
    }

    const updated = await phuthuocRepository.update(MasoNV, dto);
    return updated;
  },

  deletePhuthuoc: async (MasoNV) => {
    logger.info(`Service: Deleting phuthuoc for ${MasoNV}`);

    const existing = await phuthuocRepository.getByMasoNV(MasoNV);
    if (!existing || existing.length === 0) {
      logger.warn(`Service Warning: Cannot delete. Phuthuoc for ${MasoNV} not found`);
      throw new Error("Phuthuoc not found");
    }

    await phuthuocRepository.delete(MasoNV);
    return { message: "Phuthuoc deleted successfully" };
  },
};