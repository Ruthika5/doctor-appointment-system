import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav style={{ padding: "10px", backgroundColor: "#f2f2f2" }}>
      <Link to="/dashboard" style={{ marginRight: "10px" }}>
        Dashboard
      </Link>
      <Link to="/appointments" style={{ marginRight: "10px" }}>
        Appointments
      </Link>
      <button onClick={logout}>Logout</button>
    </nav>
  );
};

export default Navbar;
