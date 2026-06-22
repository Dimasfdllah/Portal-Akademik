const express = require("express");
const {
  verifyToken,
  authorize,
  authorizeGuru,
} = require("../middleware/verifyToken");
const nilaiController = require("../controllers/nilaiController");

const nilaiRoutes = express.Router();

nilaiRoutes.post(
  "/",
  verifyToken,
  authorize("admin", "guru"),
  nilaiController.createNilai,
);

nilaiRoutes.get(
  "/",
  verifyToken,
  authorize("admin", "guru"),
  nilaiController.getAllNilai,
);

nilaiRoutes.get(
  "/me",
  verifyToken,
  authorize("siswa"),
  nilaiController.getNilaiSaya,
);

nilaiRoutes.get(
  "/:id",
  verifyToken,
  authorize("admin", "guru"),
  nilaiController.getNilaiById,
);

nilaiRoutes.put(
  "/:id",
  verifyToken,
  authorize("admin", "guru"),
  authorizeGuru("mapel"),
  nilaiController.updateNilai,
);

nilaiRoutes.delete(
  "/:id",
  verifyToken,
  authorize("admin"),
  nilaiController.deleteNilai,
);

module.exports = nilaiRoutes;
