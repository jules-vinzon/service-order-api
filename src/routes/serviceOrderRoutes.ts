import express from "express";
import {
  getServiceOrders,
  getServiceOrder,
  createServiceOrder,
  updateServiceOrder,
  deleteServiceOrder,
} from "../controllers/serviceOrderController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.use(auth);
router.get("/", getServiceOrders);
router.get("/:id", getServiceOrder);
router.post("/", createServiceOrder);
router.put("/:id", updateServiceOrder);
router.delete("/:id", deleteServiceOrder);

export default router;
