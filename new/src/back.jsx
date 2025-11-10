import React from "react";
import { useStore } from "./Store";
import { useNavigate } from "react-router-dom";

function Back() {
  const { name, darkMode, toggleTheme } = useStore();
  const navigate = useNavigate();

  return (
    <div
      style={{
        textAlign: "center",
        height: "100vh",
        backgroundColor: darkMode ? "#121212" : "#f4f4f4",
        color: darkMode ? "#f4f4f4" : "#121212",
        transition: "0.3s",
        padding: "40px",
      }}
    >
    
      <button
        onClick={toggleTheme}
        style={{
          marginBottom: "20px",
          padding: "10px 20px",
          backgroundColor: darkMode ? "#f4f4f4" : "#121212",
          color: darkMode ? "#121212" : "#f4f4f4",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>

      <h1>Welcome to the Back Page</h1>
      <p>This page is reached from the Mid Page button.</p>
      <h1 style={{ color: darkMode ? "#90caf9" : "#1976d2" }}>
        Username: {name}
      </h1>
      <button
        onClick={() => navigate("/Home")}
        style={{
          marginTop: "30px",
          padding: "10px 20px",
          backgroundColor: darkMode ? "#90caf9" : "#1976d2",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Back;
