import { RequestHandler } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../database/db.js";

interface AuthBody {
  email?: unknown;
  password?: unknown;
}

// Регистрация
export const register: RequestHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body as AuthBody;

    // Проверяем обязательные поля
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password.trim()
    ) {
      res.status(400).json({
        message: "Email и пароль обязательны",
      });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Проверяем формат email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      res.status(400).json({
        message: "Некорректный формат email",
      });
      return;
    }

    // Проверяем длину пароля
    if (password.length < 8) {
      res.status(400).json({
        message: "Пароль должен содержать минимум 8 символов",
      });
      return;
    }

    // Проверяем, существует ли пользователь
    const existingUser = db
      .prepare("SELECT id FROM users WHERE email = ?")
      .get(normalizedEmail);

    if (existingUser) {
      res.status(409).json({
        message: "Пользователь с таким email уже существует",
      });
      return;
    }

    // Хешируем пароль
    const hashedPassword = await bcrypt.hash(password, 10);

    // Сохраняем пользователя
    const result = db
      .prepare("INSERT INTO users (email, password) VALUES (?, ?)")
      .run(normalizedEmail, hashedPassword);

    res.status(201).json({
      message: "Регистрация прошла успешно",
      user: {
        id: Number(result.lastInsertRowid),
        email: normalizedEmail,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Вход
export const login: RequestHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body as AuthBody;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      res.status(400).json({
        message: "Email и пароль обязательны",
      });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Ищем пользователя
    const user = db
      .prepare("SELECT * FROM users WHERE email = ?")
      .get(normalizedEmail) as
      | { id: number; email: string; password: string }
      | undefined;

    if (!user) {
      res.status(401).json({
        message: "Неверный email или пароль",
      });
      return;
    }

    // Сравниваем введённый пароль с хешем
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      res.status(401).json({
        message: "Неверный email или пароль",
      });
      return;
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured");
    }

    // Создаём токен
    const token = jwt.sign(
      {
        userId: user.id,
      },
      secret,
      {
        expiresIn: "1h",
      },
    );

    res.json({
      message: "Вход выполнен успешно",
      token,
      user: {
        id: user.id,
        email: user.email,
      },
    });
  } catch (error) {
    next(error);
  }
};
