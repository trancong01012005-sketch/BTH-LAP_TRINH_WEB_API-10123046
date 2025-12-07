import { CreateSachDTO } from "../dtos/thuviens/create-sach.dto.js";
import { UpdateSachDTO } from "../dtos/thuviens/update-sach.dto.js";
import { sachService } from "../services/sach.service.js";

import { validateCreateSach } from "../validators/thuviens/create-sach.validator.js";
import { validateUpdateSach } from "../validators/thuviens/update-sach.validator.js";

import { logger } from "../config/logger.js";

export const sachController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /sach");
      const sach = await sachService.getAllSach();
      res.json(sach);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByMASH: async (req, res) => {
    const MASH = req.params.MASH;
    logger.info(`Controller: GET /sach/${MASH}`);

    try {
      const sach = await sachService.getSachByMASH(MASH);
      res.json(sach);
    } catch (err) {
      logger.error(`Controller Error: getById failed (${MASH})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  create: async (req, res) => {
    try {
      logger.info("Controller: POST /sach");

      // VALIDATE INPUT
      const validData = validateCreateSach(req.body);

      // CREATE DTO
      const dto = new CreateSachDTO(validData);

      const sach = await sachService.createSach(dto);
      res.status(201).json(sach);
    } catch (err) {
      logger.error("Controller Error: create failed", err);
      res.status(400).json({ message: err.message });
    }
  },

  update: async (req, res) => {
    const MASH = req.params.MASH;
    logger.info(`Controller: PUT /sach/${MASH}`);

    try {
      // VALIDATE INPUT
      const validData = validateUpdateSach(req.body);

      // CREATE DTO
      const dto = new UpdateSachDTO(validData);

      const sach = await sachService.updateSach(MASH, dto);
      res.json(sach);
    } catch (err) {
      logger.error(`Controller Error: update failed (${MASH})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  delete: async (req, res) => {
    const MASH = req.params.MASH;
    logger.info(`Controller: DELETE /sach/${MASH}`);

    try {
      const result = await sachService.deleteSach(MASH);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: delete failed (${MASH})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};