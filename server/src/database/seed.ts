
import db from "./db.js";

export function seedEmployees() {
  const count = db
    .prepare("SELECT COUNT(*) as count FROM employees")
    .get() as { count: number };

  // Не добавляем сотрудников повторно
  if (count.count > 0) {
    return;
  }

  const employees = [
    ["Иванов Иван Иванович", "Frontend-разработчик", "Разработка"],
    ["Петров Петр Сергеевич", "Backend-разработчик", "Разработка"],
    ["Сидорова Анна Викторовна", "HR-менеджер", "HR"],
    ["Козлов Дмитрий Андреевич", "UI/UX-дизайнер", "Дизайн"],
    ["Смирнова Елена Павловна", "Бухгалтер", "Бухгалтерия"],
  ];

  const insert = db.prepare(`
    INSERT INTO employees (full_name, position, department)
    VALUES (?, ?, ?)
  `);

  const insertMany = db.transaction((items) => {
    for (const employee of items) {
      insert.run(...employee);
    }
  });

  insertMany(employees);

  console.log("Demo employees added");
}
