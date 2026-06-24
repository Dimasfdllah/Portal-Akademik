const express = require("express");
const { verifyToken, authorize } = require("../middleware/verifyToken");
const absensiController = require("../controllers/absensiController");

const absensiRoutes = express.Router();

absensiRoutes.post(
  "/",
  verifyToken,
  authorize("admin", "guru"),
  absensiController.createBulkAbsensi,
);

absensiRoutes.get(
  "/",
  verifyToken,
  authorize("admin", "guru"),
  absensiController.getAllAbsensi,
);

absensiRoutes.get(
  "/me",
  verifyToken,
  authorize("siswa"),
  absensiController.getAbsensiSaya,
);

absensiRoutes.get(
  "/:id",
  verifyToken,
  authorize("admin", "guru"),
  absensiController.getAbsensiById,
);

absensiRoutes.put(
  "/:id",
  verifyToken,
  authorize("admin", "guru"),
  absensiController.updateAbsensi,
);

absensiRoutes.delete(
  "/remove/:id",
  verifyToken,
  authorize("admin"),
  absensiController.deleteAbsensi,
);

module.exports = absensiRoutes;
