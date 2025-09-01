// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>PetStore</h2>
      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/register" style={styles.link}>Register</Link>
         <Link to="/login" style={styles.link}>Login</Link>
         
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#ff9800", // petstore theme color
    color: "#fff",
  },
  logo: { margin: 0 },
  link: { margin: "0 10px", color: "#fff", textDecoration: "none" },
};
