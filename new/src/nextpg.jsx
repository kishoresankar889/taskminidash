import React from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "./Store";

function Nextpg() {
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

      <h1>Rise of the Company</h1>
      <p>
        Praveen and Kishore, two college friends with one dream, built PK
        Technologies from a small hostel room into a global tech giant. Praveen,
        the bold CEO, led with vision, while Kishore, the quiet genius, powered
        everything behind the scenes. When success tempted them with a massive
        buyout, they almost drifted apart — but Praveen chose friendship over
        fortune. Together, they rebuilt not just a company, but a legacy founded
        on trust, loyalty, and the unbreakable bond of true friendship. The Rise
        of the CEO and His Friend — In a small college in Tamil Nadu, two
        friends, Praveen and Kishore, spent their days dreaming big. Praveen was
        the visionary, while Kishore was the realist who turned ideas into code.
        Their hostel nights became the foundation of PK Technologies — a company
        born from friendship, hard work, and belief.
      </p>

      <button
        onClick={() => navigate("/next1")}
        style={{
          padding: "10px 20px",
          borderRadius: "8px",
          backgroundColor: darkMode ? "#90caf9" : "#1976d2",
          color: "#fff",
          border: "none",
          cursor: "pointer",
          marginTop: "20px",
        }}
      >
        Next →
      </button>
    </div>
  );
}

export default Nextpg;
