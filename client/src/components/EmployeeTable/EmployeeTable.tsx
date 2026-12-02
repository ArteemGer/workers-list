import type { Employee } from "../../types/employee";

import styles from "./EmployeeTable.module.css";

interface EmployeeTableProps {
  employees: Employee[];
  loading: boolean;
}

const EmployeeTable = ({ employees, loading }: EmployeeTableProps) => {
  if (loading) {
    return <div className={styles.message}>Загрузка сотрудников...</div>;
  }

  if (employees.length === 0) {
    return <div className={styles.message}>Сотрудники не найдены</div>;
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>ФИО</th>
            <th>Должность</th>
            <th>Отдел</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.full_name}</td>
              <td>{employee.position}</td>
              <td>{employee.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
