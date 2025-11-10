import React from "react";
import { useStore } from "../Store";
import { useNavigate } from "react-router-dom";
import Next2 from "./next2";

function Next1() {
  const { darkMode, toggleTheme } = useStore();
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#121212" : "#f4f4f4",
        color: darkMode ? "#f4f4f4" : "#121212",
        minHeight: "100vh",
        padding: "30px",
        transition: "0.3s",
      }}
    >
      <button
        onClick={toggleTheme}
        style={{
          padding: "8px 16px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: darkMode ? "#f4f4f4" : "#121212",
          color: darkMode ? "#121212" : "#f4f4f4",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <h1>Chapter 2 – The Turning Point</h1>
      <p>
        PK Technologies faced a storm. A major leak in their system caused
        investors to panic and the media to question their future. But
        instead of breaking down, Praveen and Kishore rebuilt their vision —
        stronger, smarter, and with even greater unity. It wasn’t just about
        surviving anymore; it was about proving what true friendship and
        resilience could build.
        
      </p>

      <button
        onClick={() => navigate("/next2")}
        style={{
          marginTop: "30px",
          padding: "10px 20px",
          borderRadius: "8px",
          backgroundColor: darkMode ? "#90caf9" : "#1976d2",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Go to Mid Page →
      </button>
    </div>
  );
}

export default Next1;
