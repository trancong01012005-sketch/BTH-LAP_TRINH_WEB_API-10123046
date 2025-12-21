import { CreateDocgiaDTO } from "../dtos/thuviens/create-docgia.dto.js";
import { UpdateDocgiaDTO } from "../dtos/thuviens/update-docgia.dto.js";

import { docgiaService } from "../services/docgia.service.js";

import { validateCreateDocgia } from "../validators/thuviens/create-docgia.validator.js";
import { validateUpdateDocgia } from "../validators/thuviens/update-docgia.validator.js";

import { logger } from "../config/logger.js";

export const docgiaController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /thuviens");
      const docgia = await docgiaService.getAllDocgia();
      res.json(docgia);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByMADG: async (req, res) => {
    const MADG = req.params.MADG;
    logger.info(`Controller: GET /thuviens/${MADG}`);

    try {
      const docgia = await docgiaService.getDocgiaByMADG(MADG);
      res.json(docgia);
    } catch (err) {
      logger.error(`Controller Error: getByMADG failed (${MADG})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  create: async (req, res) => {
    try {
      logger.info("Controller: POST /thuviens");

      // VALMADGATE INPUT
      const validatedata = validateCreateDocgia(req.body);

      // CREATE DTO
      const dto = new CreateDocgiaDTO(validatedata);

      const docgia = await docgiaService.createDocgia(dto);
      res.status(201).json(docgia);
    } catch (err) {
      logger.error("Controller Error: create failed", err);
      res.status(400).json({ message: err.message });
    }
  },

  update: async (req, res) => {
    const MADG = req.params.MADG;
    logger.info(`Controller: PUT /thuviens/${MADG}`);

    try {
      // VALMADGATE INPUT
      const validata = validateUpdateDocgia(req.body);

      // CREATE DTO
      const dto = new UpdateDocgiaDTO(validata);

      const docgia = await docgiaService.updateDocgia(MADG, dto);
      res.json(docgia);
    } catch (err) {
      logger.error(`Controller Error: update failed (${MADG})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  delete: async (req, res) => {
    const MADG = req.params.MADG;
    logger.info(`Controller: DELETE /thuviens/${MADG}`);

    try {
      const result = await docgiaService.deleteDocgia(MADG);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: delete failed (${MADG})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};

