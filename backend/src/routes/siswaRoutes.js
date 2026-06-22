const express = require("express");
const siswaController = require("../controllers/siswaController");
const { verifyToken, authorize, authorizeGuru } = require("../middleware/verifyToken");
const { uploadSingle } = require("../middleware/uploadImage");

const siswaRoutes = express.Router();

siswaRoutes.post(
  "/",
  verifyToken,
  authorize("admin"),
  (req, res, next) => {
    uploadSingle(req, res, (err) => {
      if (err) {
        return res.status(400).json({
          success: false,
          message: "Format file tidak sesuai",
          error: err,
        });
      }
      next();
    });
  },
  siswaController.createSiswa,
);
siswaRoutes.get("/", verifyToken, authorize("admin", "guru"), siswaController.getAllSiswa);
siswaRoutes.get(
  "/:id",
  verifyToken,authorize("admin", "guru"),
  siswaController.getSiswaById,
);
siswaRoutes.put(
  "/:id",
  verifyToken,
  uploadSingle,authorize("admin"),
  siswaController.updateSiswa,
);
siswaRoutes.delete(
  "/remove/:id",
  verifyToken,authorize("admin"),
  siswaController.deleteSiswa,
);

module.exports = siswaRoutes;
