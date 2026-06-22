const express = require("express");
const mataPelajaranController = require("../controllers/mataPelajaranController");
const { verifyToken, authorize } = require("../middleware/verifyToken");

const mataPelajaranRoutes = express.Router();

mataPelajaranRoutes.post("/", verifyToken, authorize("admin"), mataPelajaranController.createMapel);
mataPelajaranRoutes.get("/", verifyToken, authorize("admin"), mataPelajaranController.getAllMapel);
mataPelajaranRoutes.get("/:id", verifyToken, authorize("admin"), mataPelajaranController.getMapelById);
mataPelajaranRoutes.put("/:id", verifyToken, authorize("admin"), mataPelajaranController.updateMapel);
mataPelajaranRoutes.delete(
  "/remove/:id",
  verifyToken,
  authorize("admin"),
  mataPelajaranController.deleteMapel,
);

module.exports = mataPelajaranRoutes;
