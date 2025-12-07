import { hanghoaRepository } from "../repositories/hanghoa.repository.js";
import { HanghoaDTO } from "../dtos/hanghoas/hanghoa.dto.js";
import { logger } from "../config/logger.js";

export const hanghoaservice = {
  getAllhanghoa: async () => {
    logger.info("Service: Getting all hanghoa");
    const hanghoa = await hanghoaRepository.getAll();
    return hanghoa.map((u) => new HanghoaDTO(u));
  },

  getHanghoaByMaLoai: async (MaLoai) => {
    logger.info(`Service: Getting hanghoa by MaLoai ${MaLoai}`);
    const hanghoa = await hanghoaRepository.getByMaloai(MaLoai);

    if (!hanghoa) {
      logger.warn(`Service Warning: hanghoa ${MaLoai} not found`);
      throw new Error("hanghoa not found");
    }

    return new HanghoaDTO(hanghoa);
  },

  getHanghoaByMaHang: async (MaHang) => {
    logger.info(`Service: Getting hanghoa by MaHang ${MaHang}`);
    const hanghoa = await hanghoaRepository.getByMahang(MaHang);
    if(!hanghoa){
      logger.warn();
      throw new Error("hanghoa not found");
    }
    return new HanghoaDTO(hanghoa);
  },

  getHanghoaByTenLoai: async (TenLoai) => {
    logger.info(`Service: Getting hanghoa by TenLoai ${TenLoai}`);
    const hanghoa = await hanghoaRepository.getByTenLoai(TenLoai);
    if (!hanghoa || hanghoa.length === 0) {
      logger.warn(`Service Warning: hanghoa ${TenLoai} not found`);
      throw new Error("hanghoa not found");
    }

    return hanghoa.map((u) => new HanghoaDTO(u));
  },

  getHanghoaBySoLuongCon: async (SoLuongCon) => {
    logger.info(`Service: Getting hanghoa with SoLuongCon less than ${SoLuongCon}`);
    const hanghoa = await hanghoaRepository.getByHanghoaithon5(SoLuongCon);
    if (!hanghoa || hanghoa.length === 0) {
      logger.warn(`Service Warning: No hanghoa found with SoLuongCon less than ${SoLuongCon}`);
      throw new Error("No hanghoa found");
    }

    return hanghoa.map((u) => new HanghoaDTO(u));
  },

  getHanghoaTongByMaHang: async (MaHang) => {
    logger.info(`Service: Getting complete hanghoa info by MaHang ${MaHang}`);
    const hanghoa = await hanghoaRepository.getByHanghoaTong(MaHang);
    if (!hanghoa) {
      logger.warn(`Service Warning: Complete hanghoa info with MaHang ${MaHang} not found`);
      throw new Error("hanghoa not found");
    }
    return hanghoa;
  },

  createHanghoa: async (dto) => {
    logger.info(`Service: Creating new hanghoa ${dto.TenHang}`);
    const created = await hanghoaRepository.create(dto);
    return new HanghoaDTO(created);
  },

  updateHanghoa: async (MaHang, dto) => {
    logger.info(`Service: Updating hanghoa ${MaHang}`);

    const kiemtra = await hanghoaRepository.getByMahang(MaHang);
    if (!kiemtra) {
      logger.warn(`Service Warning: Cannot update. Hanghoa ${MaHang} not found`);
      throw new Error("User not found");
    }

    const updated = await hanghoaRepository.update(MaHang, dto);
    return new HanghoaDTO(updated);
  },

  deleteHanghoa: async (MaHang) => {
    logger.info(`Service: Deleting hanghoa ${MaHang}`);

    const kiemtra = await hanghoaRepository.getByMahang(MaHang);
    if (!kiemtra) {
      logger.warn(`Service Warning: Cannot delete. User ${MaHang} not found`);
      throw new Error("User not found");
    }

    await hanghoaRepository.delete(MaHang);
    return { message: "User deleted successfully" };
  },
};
