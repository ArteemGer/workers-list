import { useState } from "react";
import axios from "axios";

import { createEmployee } from "../../services/employees";
import type { Employee } from "../../types/employee";

import styles from "./EmployeeModal.module.css";
import toast from "react-hot-toast";

interface EmployeeModalProps {
  onClose: () => void;
  onEmployeeCreated: (employee: Employee) => void;
}

const EmployeeModal = ({ onClose, onEmployeeCreated }: EmployeeModalProps) => {
  const [fullName, setFullName] = useState("");
  const [position, setPosition] = useState("");
  const [department, setDepartment] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!fullName.trim() || !position.trim() || !department.trim()) {
      setError("Заполните все поля");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const employee = await createEmployee({
        fullName: fullName.trim(),
        position: position.trim(),
        department: department.trim(),
      });

      onEmployeeCreated(employee);
      toast.success("Сотрудник успешно добавлен!");
      onClose();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message || "Не удалось добавить сотрудника",
        );
      } else {
        setError("Произошла неизвестная ошибка");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 id="modal-title">Добавить сотрудника</h2>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Закрыть"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="fullName">ФИО</label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Иванов Иван Иванович"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="position">Должность</label>
            <input
              id="position"
              type="text"
              value={position}
              onChange={(event) => setPosition(event.target.value)}
              placeholder="Frontend-разработчик"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="department">Отдел</label>
            <select
              id="department"
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              required
            >
              <option value="">Выберите отдел</option>
              <option value="Разработка">Разработка</option>
              <option value="HR">HR</option>
              <option value="Дизайн">Дизайн</option>
              <option value="Бухгалтерия">Бухгалтерия</option>
            </select>
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onClose}
              disabled={loading}
            >
              Отмена
            </button>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? "Добавление..." : "Добавить"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeModal;
