import { CreateGiabanDTO } from "../dtos/giabans/create-giaban.dto.js";
import { UpdateGiabanDTO } from "../dtos/giabans/update-giaban.dto.js";

import { giabanservice } from "../services/giaban.service.js";

import { validateCreateGiaban } from "../validators/giabans/create-giaban.validator.js";
import { validateUpdateGiaban } from "../validators/giabans/update-giaban.validator.js";

import { logger } from "../config/logger.js";
import { de } from "zod/locales";

export const giabanController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /giabans");
      const giabans = await giabanservice.getAllgiaban();
      res.json(giabans);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByMaGB: async (req, res) => {
    const MaGB = +req.params.MaGB;
    logger.info(`Controller: GET /giabans/${MaGB}`);

    try {
      const giaban = await giabanservice.getGiabanByMaGB(MaGB);
      res.json(giaban);
    } catch (err) {
      logger.error(`Controller Error: getByMaHang failed (${MaGB})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  getByMaHang: async (req, res) => {
    const MaHang = +req.params.MaHang;
    logger.info(`Controller: GET /giabans/${MaHang}`);

    try {
      const giaban = await giabanservice.getGiabanByMaHang(MaHang);
      res.json(giaban);
    } catch (err) {
      logger.error(`Controller Error: getByMaHang failed (${MaHang})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  getByMaHangNgay: async (req, res) => {
    const MaHang = req.params.MaHang;
    logger.info(`Controller: GET /giabans/mahang/${MaHang}`);
    try {
      const giaban = await giabanservice.getGiabanByMaHangNgay(MaHang);
      res.json(giaban);
    } catch (err) {
      logger.error(`Controller Error: getByMaHang failed (${MaHang})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  getByNgayKhoangGia: async (req, res) => {
    const giamin = +req.params.giamin;
    const giamax = +req.params.giamax;
    logger.info(`Controller: GET /giabans/giakhoang/${giamin}/${giamax}`);
    try {
      const giaban = await giabanservice.getGiabanByNgayKhoangGia(giamin, giamax);
      res.json(giaban);
    } catch (err) {
      logger.error(`Controller Error: getByNgayKhoangGia failed (${giamin}-${giamax})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  create: async (req, res) => {
      try {
        logger.info("Controller: POST /giabans");
        // VALIDATE INPUT
        const validData = validateCreateGiaban(req.body);
        // CREATE DTO
        const dto = new CreateGiabanDTO(validData);
        const giaban = await giabanservice.createGiaban(dto);
        res.status(201).json(giaban);
      } catch (err) {
        logger.error("Controller Error: create failed", err);
        res.status(400).json({ message: err.message });
      }
  },
  
  update: async (req, res) => {
      const MaGB = +req.params.MaGB;
      logger.info(`Controller: PUT /giabans/${MaGB}`);
  
      try {
        // VALIDATE INPUT
        const validData = validateUpdateGiaban(req.body);
        // CREATE DTO
        const dto = new UpdateGiabanDTO(validData);
        const giaban = await giabanservice.updateGiaban(MaGB, dto);
        res.json(giaban);
      } catch (err) {
        logger.error(`Controller Error: update failed (${MaGB})`, err);
        res.status(400).json({ message: err.message });
      }
  },

  delete: async (req, res) => {
      const MaGB = +req.params.MaGB;
      logger.info(`Controller: DELETE /giabans/${MaGB}`);
  
      try {
        const result = await giabanservice.deleteGiaban(MaGB);
        res.json(result);
      } catch (err) {
        logger.error(`Controller Error: delete failed (${MaGB})`, err);
        res.status(404).json({ message: err.message });
      }
    },
}