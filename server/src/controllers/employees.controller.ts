import { RequestHandler } from "express";
import db from "../database/db.js";

interface Employee {
  id: number;
  full_name: string;
  position: string;
  department: string;
}

interface EmployeeBody {
  fullName?: unknown;
  position?: unknown;
  department?: unknown;
}

// Получение списка сотрудников
export const getEmployees: RequestHandler = (req, res, next) => {
  try {
    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";

    const department =
      typeof req.query.department === "string"
        ? req.query.department.trim()
        : "";

    let query = "SELECT * FROM employees";
    const params: string[] = [];

    // Фильтр по отделу
    if (department) {
      query += " WHERE department = ?";
      params.push(department);
    }

    query += " ORDER BY id ASC";

    // Получаем сотрудников из базы данных
    const employees = db.prepare(query).all(...params) as Employee[];

    // Поиск по ФИО без учёта регистра
    const filteredEmployees = search
      ? employees.filter((employee) =>
          employee.full_name
            .toLocaleLowerCase("ru")
            .includes(search.toLocaleLowerCase("ru")),
        )
      : employees;

    res.json(filteredEmployees);
  } catch (error) {
    next(error);
  }
};

// Добавление сотрудника
export const createEmployee: RequestHandler = (req, res, next) => {
  try {
    const { fullName, position, department } = req.body as EmployeeBody;

    // Проверяем обязательные поля
    if (
      typeof fullName !== "string" ||
      typeof position !== "string" ||
      typeof department !== "string" ||
      !fullName.trim() ||
      !position.trim() ||
      !department.trim()
    ) {
      res.status(400).json({
        message: "Все поля обязательны для заполнения",
      });
      return;
    }

    const normalizedName = fullName.trim();
    const normalizedPosition = position.trim();
    const normalizedDepartment = department.trim();

    // Сохраняем сотрудника
    const result = db
      .prepare(
        `
        INSERT INTO employees (full_name, position, department)
        VALUES (?, ?, ?)
      `,
      )
      .run(normalizedName, normalizedPosition, normalizedDepartment);

    res.status(201).json({
      message: "Сотрудник успешно добавлен",
      employee: {
        id: Number(result.lastInsertRowid),
        full_name: normalizedName,
        position: normalizedPosition,
        department: normalizedDepartment,
      },
    });
  } catch (error) {
    next(error);
  }
};
