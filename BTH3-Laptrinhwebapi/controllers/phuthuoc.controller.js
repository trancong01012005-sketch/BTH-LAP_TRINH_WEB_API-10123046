import { CreatePhuthuocDTO } from "../dtos/nhanvien2s/create-phuthuoc.dto.js";
import { UpdatePhuthuocDTO } from "../dtos/nhanvien2s/update-phuthuoc.dto.js";
import { phuthuocService } from "../services/phuthuoc.service.js";

import { validateCreatePhuthuoc } from "../validators/nhanvien2s/create-phuthuoc.validator.js";
import { validateUpdatePhuthuoc } from "../validators/nhanvien2s/update-phuthuoc.validator.js";

import { logger } from "../config/logger.js";

export const phuthuocController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /phuthuoc");
      const phuthuoc = await phuthuocService.getAllPhuthuoc();
      res.json(phuthuoc);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getPhuthuocByMasoNV: async (req, res) => {
    const MasoNV = req.params.MasoNV;
    logger.info(`Controller: GET /phuthuoc/${MasoNV}`);

    try {
      const phuthuoc = await phuthuocService.getPhuthuocByMasoNV(MasoNV);
      res.json(phuthuoc);
    } catch (err) {
      logger.error(`Controller Error: getByMasoNV failed (${MasoNV})`, err);
      res.status(500).json({ message: err.message });
    }
  },

  create: async (req, res) => {
    try {
      logger.info("Controller: POST /phuthuoc");

      // VALIDATE INPUT
      const validData = validateCreatePhuthuoc(req.body);

      // CREATE DTO
      const dto = new CreatePhuthuocDTO(validData);

      const phuthuoc = await phuthuocService.createPhuthuoc(dto);
      res.status(201).json(phuthuoc);
    } catch (err) {
      logger.error("Controller Error: create failed", err);
      res.status(400).json({ message: err.message });
    }
  },

  update: async (req, res) => {
    const MasoNV = req.params.MasoNV;
    logger.info(`Controller: PUT /phuthuoc/${MasoNV}`);

    try {
      // VALIDATE INPUT
      const validData = validateUpdatePhuthuoc(req.body);

      // CREATE DTO
      const dto = new UpdatePhuthuocDTO(validData);

      const phuthuoc = await phuthuocService.updatePhuthuoc(MasoNV, dto);
      res.json(phuthuoc);
    } catch (err) {
      logger.error(`Controller Error: update failed (${MasoNV})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  delete: async (req, res) => {
    const MasoNV = req.params.MasoNV;
    logger.info(`Controller: DELETE /phuthuoc/${MasoNV}`);

    try {
      const result = await phuthuocService.deletePhuthuoc(MasoNV);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: delete failed (${MasoNV})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};