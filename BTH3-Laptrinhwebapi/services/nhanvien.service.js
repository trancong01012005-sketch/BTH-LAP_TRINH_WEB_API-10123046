import { nhanvienRepository } from "../repositories/nhanvien.repository.js";
import { NhanvienDTO } from "../dtos/nhanvien2s/nhanvien.dto.js";
import { logger } from "../config/logger.js";

export const nhanvienService = {
  getAllNhanvien: async () => {
    logger.info("Service: Getting all nhanvien");
    const nhanvien = await nhanvienRepository.getAll();
    return nhanvien.map((nv) => new NhanvienDTO(nv));
  },

  getNhanvienByMasoNV: async (MasoNV) => {
    logger.info(`Service: Getting nhanvien by MasoNV ${MasoNV}`);
    const nhanvien = await nhanvienRepository.getByMasoNV(MasoNV);

    if (!nhanvien) {
      logger.warn(`Service Warning: Nhanvien ${MasoNV} not found`);
      throw new Error("Nhanvien not found");
    }

    return new NhanvienDTO(nhanvien);
  },

  createNhanvien: async (dto) => {
    logger.info(`Service: Creating new nhanvien ${dto.Ten}`);
    const created = await nhanvienRepository.create(dto);
    return new NhanvienDTO(created);
  },

  updateNhanvien: async (MasoNV, dto) => {
    logger.info(`Service: Updating nhanvien ${MasoNV}`);

    const existing = await nhanvienRepository.getByMasoNV(MasoNV);
    if (!existing) {
      logger.warn(`Service Warning: Cannot update. Nhanvien ${MasoNV} not found`);
      throw new Error("Nhanvien not found");
    }

    const updated = await nhanvienRepository.update(MasoNV, dto);
    return new NhanvienDTO(updated);
  },

  deleteNhanvien: async (MasoNV) => {
    logger.info(`Service: Deleting nhanvien ${MasoNV}`);

    const existing = await nhanvienRepository.getByMasoNV(MasoNV);
    if (!existing) {
      logger.warn(`Service Warning: Cannot delete. Nhanvien ${MasoNV} not found`);
      throw new Error("Nhanvien not found");
    }

    await nhanvienRepository.delete(MasoNV);
    return { message: "Nhanvien deleted successfully" };
  },
};