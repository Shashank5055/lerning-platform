import React from "react";
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h1>E-Learning-Platform</h1>
      <nav>
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
        <NavLink to="/courses" className={({ isActive }) => isActive ? "active" : ""}>Courses</NavLink>
        <NavLink to="/pricing" className={({ isActive }) => isActive ? "active" : ""}>Pricing</NavLink>
        <NavLink to="/feedback" className={({ isActive }) => isActive ? "active" : ""}>Feedback</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>About</NavLink>
      </nav>
    </header>
  );
}

export default Header;
