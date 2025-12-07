import { giabanRepository } from "../repositories/giaban.repository.js";
import { GiabanDTO} from "../dtos/giabans/giaban.dto.js";
import { logger } from "../config/logger.js";

export const giabanservice = {
  getAllgiaban: async () => {
    logger.info("Service: Getting all giaban");
    const giaban = await giabanRepository.getAll();
    return giaban.map((u) => new GiabanDTO(u));
  },

  getGiabanByMaGB: async (MaGB) => {
    logger.info(`Service: Getting giaban by MaHang ${MaGB}`);
    const giaban = await giabanRepository.getByMaGB(MaGB);

    if (!giaban) {
      logger.warn(`Service Warning: giaban ${MaGB} not found`);
      throw new Error("giaban not found");
    }

    return new GiabanDTO(giaban);
  },

  getGiabanByMaHang: async (MaHang) => {
    logger.info(`Service: Getting giaban by MaHang ${MaHang}`);
    const giaban = await giabanRepository.getByMaHang(MaHang);

    if (!giaban) {
      logger.warn(`Service Warning: giaban ${MaHang} not found`);
      throw new Error("giaban not found");
    }

    return new GiabanDTO(giaban);
  },

  getGiabanByMaHangNgay: async (MaHang) => {
    logger.info(`Service: Getting giaban for MaHang ${MaHang} by current date`);
    const giaban = await giabanRepository.getByMaHangNgay(MaHang);
    if (!giaban) {
      logger.warn(`Service Warning: No giaban found for MaHang ${MaHang} at current date`);
      throw new Error("No giaban found for MaHang at current date");
    }

    return new GiabanDTO(giaban);
  },

  getGiabanByNgayKhoangGia: async (giamin, giamax) => {
    logger.info(`Service: Getting giaban with GiaBan between ${giamin} and ${giamax}`);
    const giaban = await giabanRepository.getByNgayTrongKhoangGia(giamin, giamax);
    if (!giaban || giaban.length === 0) {
      logger.warn(`Service Warning: No giaban found in the price range ${giamin} - ${giamax}`);
      throw new Error("No sale found within the specified price and date range");
    }

    return giaban.map((u) => new GiabanDTO(u));
  },

  createGiaban: async (dto) => {
    logger.info(`Service: Creating new giaban ${dto.Gia}`);
    const created = await giabanRepository.create(dto);
    return new GiabanDTO(created);
  },

  updateGiaban: async (MaGB, dto) => {
    logger.info(`Service: Updating giaban ${MaGB}`);

    const kiemtra = await giabanRepository.getByMaGB(MaGB);
    if (!kiemtra) {
      logger.warn(`Service Warning: Cannot update. Giaban ${MaGB} not found`);
      throw new Error("User not found");
    }

    const updated = await giabanRepository.update(MaGB, dto);
    return new GiabanDTO(updated);
  },

  deleteGiaban: async (MaGB) => {
    logger.info(`Service: Deleting giaban ${MaGB}`);

    const existing = await giabanRepository.getByMaGB(MaGB);
    if (!existing) {
      logger.warn(`Service Warning: Cannot delete. Giaban ${MaGB} not found`);
      throw new Error("User not found");
    }

    await giabanRepository.delete(MaGB);
    return { message: "User deleted successfully" };
  },
};
