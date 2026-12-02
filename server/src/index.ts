
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { initializeDatabase } from "./database/init.js";
import { seedEmployees } from "./database/seed.js";
import authRoutes from "./routes/auth.routes.js";
import employeesRoutes from "./routes/employees.routes.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Проверочный маршрут
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    message: "Employee List API is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/employees", employeesRoutes);

initializeDatabase();
seedEmployees();

app.use(
  (
    error: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error(error);

    res.status(500).json({
      message: 'Внутренняя ошибка сервера',
    })
  }
)

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
