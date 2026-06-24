const express = require("express");
const pelanggaranController = require("../controllers/pelanggaranController");
const {
  verifyToken,
  authorize,
} = require("../middleware/verifyToken");

const pelanggaranRoutes = express.Router();

pelanggaranRoutes.post(
  "/",
  verifyToken,
  authorize("admin"),
  pelanggaranController.createPelanggaran
);

pelanggaranRoutes.get(
  "/",
  verifyToken,
  authorize("admin", "guru"),
  pelanggaranController.getAllPelanggaran
);

pelanggaranRoutes.get(
  "/:id",
  verifyToken,
  authorize("admin", "guru"),
  pelanggaranController.getPelanggaranById
);

pelanggaranRoutes.put(
  "/:id",
  verifyToken,
  authorize("admin"),
  pelanggaranController.updatePelanggaran
);

pelanggaranRoutes.delete(
  "/remove/:id",
  verifyToken,
  authorize("admin"),
  pelanggaranController.deletePelanggaran
);

module.exports = pelanggaranRoutes;