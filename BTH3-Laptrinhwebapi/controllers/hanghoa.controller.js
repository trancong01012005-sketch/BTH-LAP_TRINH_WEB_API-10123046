import { CreateHanghoaDTO } from "../dtos/hanghoas/create-hanghoa.dto.js";
import { UpdateHanghoaDTO } from "../dtos/hanghoas/update-hanghoa.dto.js";
import { hanghoaservice } from "../services/hanghoa.service.js";

import { validateCreateHanghoa } from "../validators/hanghoas/create-hanghoa.validator.js";
import { validateUpdateHanghoa } from "../validators/hanghoas/update-hanghoa.validator.js";

import { logger } from "../config/logger.js";

export const hanghoaController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /hanghoas");
      const hanghoas = await hanghoaservice.getAllhanghoa();
      res.json(hanghoas);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByMaLoai: async (req, res) => {
    const MaLoai = +req.params.MaLoai;
    logger.info(`Controller: GET /hanghoas/${MaLoai}`);

    try {
      const hanghoa = await hanghoaservice.getHanghoaByMaLoai(MaLoai);
      res.json(hanghoa);
    } catch (err) {
      logger.error(`Controller Error: getByMaLoai failed (${MaLoai})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  getByMaHang: async(req, res) => {
    const MaHang = +req.params.MaHang;
    logger.info(`Controller: GET /hanghoas/${MaHang}`);
    try{
      const hanghoa = await hanghoaservice.getHanghoaByMaHang(MaHang);
      res.json(hanghoa);
    } catch (err){
      logger.error(`Controller Error: getByMaHang failed (${MaHang})`, er);
      res.status(404).json({message: err.message});
    }
  },

  getByTenLoai: async (req, res) => {
    const TenLoai = req.params.TenLoai;
    logger.info(`Controller: GET /hanghoas by TenLoai/${TenLoai}`);
    try {
      const hanghoa = await hanghoaservice.getHanghoaByTenLoai(TenLoai);
      res.json(hanghoa);
    } catch (err) {
      logger.error(`Controller Error: getByTenLoai failed (${TenLoai})`, err);
      res.status(404).json({ message: err.message });
    }
 },

   getBySoLuongCon: async (req, res) => {
    const SoLuongCon = +req.params.SoLuongCon;
    logger.info(`Controller: GET /hanghoas by SoLuongCon/${SoLuongCon}`);
    try {
      const hanghoa = await hanghoaservice.getHanghoaBySoLuongCon(SoLuongCon);
      res.json(hanghoa);
    } catch (err) {
      logger.error(`Controller Error: getBySoLuongCon failed (${SoLuongCon})`, err);
      res.status(404).json({ message: err.message });
    }
   },

   getHanghoaTong: async (req, res) => {
    const MaHang = +req.params.MaHang;
    logger.info(`Controller: GET /hanghoas/tong/${MaHang}`);
    try {
      const hanghoa = await hanghoaservice.getHanghoaTongByMaHang(MaHang);
      res.json(hanghoa);
    } catch (err) {
      logger.error(`Controller Error: getHanghoaTong failed (${MaHang})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  create: async (req, res) => {
    try {
      logger.info("Controller: POST /hanghoas");
      // VALIDATE INPUT
      const validData = validateCreateHanghoa(req.body);
      // CREATE DTO
      const dto = new CreateHanghoaDTO(validData);
      const hanghoa = await hanghoaservice.createHanghoa(dto);
      res.status(201).json(hanghoa);
    } catch (err) {
      logger.error("Controller Error: create failed", err);
      res.status(400).json({ message: err.message });
    }
  },

  update: async (req, res) => {
    const MaHang = +req.params.MaHang;
    logger.info(`Controller: PUT /hanghoas/${MaHang}`);

    try {
      // VALIDATE INPUT
      const validData = validateUpdateHanghoa(req.body);
      // CREATE DTO
      const dto = new UpdateHanghoaDTO(validData);
      const hanghoa = await hanghoaservice.updateHanghoa(MaHang, dto);
      res.json(hanghoa);
    } catch (err) {
      logger.error(`Controller Error: update failed (${MaHang})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  delete: async (req, res) => {
    const MaHang = +req.params.MaHang;
    logger.info(`Controller: DELETE /hanghoas/${MaHang}`);

    try {
      const result = await hanghoaservice.deleteHanghoa(MaHang);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: delete failed (${MaHang})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};
