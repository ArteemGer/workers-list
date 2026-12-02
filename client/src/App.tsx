import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import Employees from "./pages/Employee/Employees";

function App() {
  const router = createBrowserRouter([
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
    {
      element: <ProtectedRoute />,
      children: [
        {
          path: "/employees",
          element: <Employees />,
        },
      ],
    },
    {
      path: "/",
      element: <Navigate to="/employees" replace />,
    },
    {
      path: "*",
      element: <Navigate to="/login" replace />,
    },
  ]);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
