const express = require("express");
const { verifyToken, authorize } = require("../middleware/verifyToken");
const kelasController = require("../controllers/kelasController");

const kelasRoutes = express.Router();

kelasRoutes.post("/", verifyToken, authorize("admin"), kelasController.createKelas);
kelasRoutes.get("/", verifyToken, authorize("admin"), kelasController.getAllKelas);
kelasRoutes.get("/:id", verifyToken, authorize("admin"), kelasController.getKelasById);
kelasRoutes.put("/:id", verifyToken, authorize("admin"), kelasController.updateKelas);
kelasRoutes.delete(
  "/remove/:id",
  verifyToken,
  authorize("admin"),
  kelasController.deleteKelas,
);

module.exports = kelasRoutes;
