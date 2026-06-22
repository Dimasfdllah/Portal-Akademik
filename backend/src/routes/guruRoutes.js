const express = require("express");
const { verifyToken, authorize } = require("../middleware/verifyToken");
const guruController = require("../controllers/guruController");

const guruRoutes = express.Router();

guruRoutes.post("/", verifyToken, authorize("admin"), guruController.createGuru);
guruRoutes.get("/", verifyToken, authorize("admin"), guruController.getAllGuru);
guruRoutes.get("/:id", verifyToken, authorize("admin"), guruController.getGuruById);
guruRoutes.put("/:id", verifyToken, authorize("admin"), guruController.updateGuru);
guruRoutes.delete(
  "/remove/:id",
  verifyToken,
  authorize("admin"),
  guruController.deleteGuru,
);

module.exports = guruRoutes;
