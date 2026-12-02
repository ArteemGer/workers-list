import { useNavigate } from "react-router";

import type { User } from "../../types/employee";

import styles from "./Header.module.css";
import { LogOut, Users } from "lucide-react";

const Header = () => {
  const navigate = useNavigate();

  const userData = localStorage.getItem("user");
  const user: User | null = userData ? JSON.parse(userData) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Users />
          Список сотрудников
        </div>

        <div className={styles.userSection}>
          {user && <span className={styles.email}>{user.email}</span>}

          <button className={styles.logoutButton} onClick={handleLogout}>
            Выйти
            <LogOut size="14" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
