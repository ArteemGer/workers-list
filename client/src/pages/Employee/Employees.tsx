import { useEffect, useState } from "react";
import axios from "axios";
import { getEmployees } from "../../services/employees";
import type { Employee } from "../../types/employee";
import EmployeeTable from "../../components/EmployeeTable/EmployeeTable";
import styles from "./Employees.module.css";
import Header from "../../components/Header/Header";
import EmployeeModal from "../../components/EmployeeModal/EmployeeModal";
import { Plus } from "lucide-react";

const Employees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchEmployees = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getEmployees(search, department);
        setEmployees(data);
      } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
          setError(
            error.response?.data?.message ||
              "Не удалось загрузить список сотрудников",
          );
        } else {
          setError("Произошла неизвестная ошибка");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, [search, department]);

  const handleReset = () => {
    setSearchInput("");
    setSearch("");
    setDepartment("");
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setSearch(searchInput.trim());
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [searchInput]);

  const handleEmployeeCreated = (employee: Employee) => {
    setEmployees((prevEmployees) =>
      [...prevEmployees, employee].sort((a, b) => a.id - b.id),
    );
  };

  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={styles.container}>
          <div className={styles.pageHeader}>
            <div>
              <h1>Сотрудники</h1>
              <p>Управление списком сотрудников компании</p>
            </div>
            <button
              type="button"
              className={styles.addButton}
              onClick={() => setIsModalOpen(true)}
            >
              <Plus size="18" /> Добавить сотрудника
            </button>
          </div>

          <section className={styles.filters}>
            <div className={styles.searchForm}>
              <input
                type="text"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder={"Поиск по ФИО..."}
              />
            </div>

            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
            >
              <option value="">Все отделы</option>
              <option value="Разработка">Разработка</option>
              <option value="HR">HR</option>
              <option value="Дизайн">Дизайн</option>
              <option value="Бухгалтерия">Бухгалтерия</option>
            </select>

            <button
              type="button"
              className={styles.resetButton}
              onClick={handleReset}
            >
              Сбросить
            </button>
          </section>

          {error && <p className={styles.error}>{error}</p>}

          <EmployeeTable employees={employees} loading={loading} />
        </div>
      </main>

      {isModalOpen && (
        <EmployeeModal
          onClose={() => setIsModalOpen(false)}
          onEmployeeCreated={handleEmployeeCreated}
        />
      )}
    </>
  );
};

export default Employees;
