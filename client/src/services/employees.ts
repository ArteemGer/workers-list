import instance from "./api";
import type { Employee, CreateEmployeeData } from "../types/employee";

export const getEmployees = async (
  search = "",
  department = "",
): Promise<Employee[]> => {
  const response = await instance.get<Employee[]>("/employees", {
    params: {
      search: search || undefined,
      department: department || undefined,
    },
  });

  return response.data;
};

export const createEmployee = async (
  data: CreateEmployeeData,
): Promise<Employee> => {
  const response = await instance.post<{ employee: Employee }>(
    "/employees",
    data,
  );

  return response.data.employee;
};
