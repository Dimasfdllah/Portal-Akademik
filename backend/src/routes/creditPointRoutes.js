const express = require("express");
const CreditPoint = require("../controllers/creditPointController");
const { verifyToken, authorize } = require("../middleware/verifyToken");

const pelanggaranRoutes = express.Router();

pelanggaranRoutes.post(
  "/",
  verifyToken,
  authorize("admin", "guru"),
  CreditPoint.createCreditPoint,
);

pelanggaranRoutes.get(
  "/",
  verifyToken,
  authorize("admin", "guru"),
  CreditPoint.getAllCreditPoint,
);

pelanggaranRoutes.get(
  "/me",
  verifyToken,
  authorize("siswa"),
  CreditPoint.getAllCreditPoint,
);

pelanggaranRoutes.get(
  "/siswa/:id",
  verifyToken,
  authorize("siswa"),
  CreditPoint.getAllCreditPoint,
);

pelanggaranRoutes.get(
  "/:id",
  verifyToken,
  authorize("admin", "guru"),
  CreditPoint.getCreditPointById,
);

pelanggaranRoutes.put(
  "/:id",
  verifyToken,
  authorize("admin"),
  CreditPoint.updateCreditPoint,
);

pelanggaranRoutes.delete(
  "/remove/:id",
  verifyToken,
  authorize("admin"),
  CreditPoint.deleteCreditPoint,
);



module.exports = pelanggaranRoutes;
