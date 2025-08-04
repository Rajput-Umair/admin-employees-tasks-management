import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { getLocalStorage, setLocalStorage } from "./utils/LocalStorage";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  const [authData] = useContext(AuthContext);

  const [user, setUser] = useState(null);
  const [logInUserData, setLogInUserData] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    try {
      if (loggedInUser) {
        const userData = JSON.parse(loggedInUser);

        setUser(userData.role);
        setLogInUserData(userData.data);
      }
    } catch (error) {
      console.error("Failed to parse loggedInUser:", error);
      localStorage.removeItem("loggedInUser");
    }
  }, []);

  const handleLogin = (email, password) => {
    if (
      authData.admin.find((e) => email == e.email && password == e.password)
    ) {
      const admin = authData.admin.find(
        (e) => email == e.email && password == e.password
      );
      console.log(admin, "admin");

      setUser("admin");

      setLogInUserData(admin);
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role: "admin", data: admin })
      );
    } else if (
      authData.employees.find((e) => email == e.email && password == e.password)
    ) {
      const employee = authData.employees.find(
        (e) => email == e.email && password == e.password
      );

      setUser("employee");
      setLogInUserData(employee);
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role: "employee", data: employee })
      );
    } else {
      alert("Invalid Crendential");
    }
  };

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == "admin" ? (
        <AdminDashboard logout={setUser} data={logInUserData} />
      ) : user == "employee" ? (
        <EmployeeDashboard logout={setUser} data={logInUserData} />
      ) : null}
    </>
  );
};

export default App;
