import { Router } from "express";

import {
  getEmployees,
  createEmployee,
} from "../controllers/employees.controller.js";

import { authenticateToken } from "../middleware/auth.middleware.js";

const router = Router();

// Все маршруты сотрудников требуют авторизации
router.use(authenticateToken);

router.get("/", getEmployees);
router.post("/", createEmployee);

export default router;