import { RequestHandler } from "express";
import jwt from "jsonwebtoken";

export const authenticateToken: RequestHandler = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Проверяем наличие токена
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({
      message: "Необходима авторизация",
    });
    return;
  }

  const token = authHeader.split(" ")[1];
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    res.status(500).json({
      message: "Ошибка конфигурации сервера",
    });
    return;
  }

  try {
    const decoded = jwt.verify(token, secret);

    if (
      typeof decoded !== "object" ||
      decoded === null ||
      typeof decoded.userId !== "number"
    ) {
      res.status(401).json({
        message: "Некорректный токен",
      });
      return;
    }

    // Сохраняем ID пользователя для следующих обработчиков
    res.locals.userId = decoded.userId;

    next();
  } catch {
    res.status(401).json({
      message: "Недействительный или просроченный токен",
    });
  }
};
