import { CreateNhanvienDTO } from "../dtos/nhanvien2s/create-nhanvien.dto.js";
import { UpdateNhanvienDTO } from "../dtos/nhanvien2s/update-nhanvien.dto.js";
import { nhanvienService } from "../services/nhanvien.service.js";

import { validateCreateNhanvien } from "../validators/nhanvien2s/create-nhanvien.validator.js";
import { validateUpdateNhanvien } from "../validators/nhanvien2s/update-nhanvien.validator.js";

import { logger } from "../config/logger.js";

export const nhanvienController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /nhanvien");
      const nhanvien = await nhanvienService.getAllNhanvien();
      res.json(nhanvien);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByMasoNV: async (req, res) => {
    const MasoNV = req.params.MasoNV;
    logger.info(`Controller: GET /nhanvien/${MasoNV}`);

    try {
      const nhanvien = await nhanvienService.getNhanvienByMasoNV(MasoNV);
      res.json(nhanvien);
    } catch (err) {
      logger.error(`Controller Error: getById failed (${MasoNV})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  create: async (req, res) => {
    try {
      logger.info("Controller: POST /nhanvien");

      // VALIDATE INPUT
      const validData = validateCreateNhanvien(req.body);

      // CREATE DTO
      const dto = new CreateNhanvienDTO(validData);

      const nhanvien = await nhanvienService.createNhanvien(dto);
      res.status(201).json(nhanvien);
    } catch (err) {
      logger.error("Controller Error: create failed", err);
      res.status(400).json({ message: err.message });
    }
  },

  update: async (req, res) => {
    const MasoNV = req.params.MasoNV;
    logger.info(`Controller: PUT /nhanvien/${MasoNV}`);

    try {
      // VALIDATE INPUT
      const validData = validateUpdateNhanvien(req.body);

      // CREATE DTO
      const dto = new UpdateNhanvienDTO(validData);

      const nhanvien = await nhanvienService.updateNhanvien(MasoNV, dto);
      res.json(nhanvien);
    } catch (err) {
      logger.error(`Controller Error: update failed (${MasoNV})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  delete: async (req, res) => {
    const MasoNV = req.params.MasoNV;
    logger.info(`Controller: DELETE /nhanvien/${MasoNV}`);

    try {
      const result = await nhanvienService.deleteNhanvien(MasoNV);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: delete failed (${MasoNV})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};