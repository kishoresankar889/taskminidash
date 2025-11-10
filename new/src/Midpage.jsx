import React from "react";
import { useStore } from "./Store";
import { useNavigate } from "react-router-dom";
import './midpage.css'
import Next2 from "./nextpage/next2";


function Midpage() {
  const { name, password, darkMode, toggleTheme } = useStore();
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#121212" : "#f4f4f4",
        color: darkMode ? "#f4f4f4" : "#121212",
        textAlign: "center",
        height: "100vh",
        transition: "0.3s",
        paddingTop: "50px",
      }}
    >
      <button 
       style={{
          padding: "8px 20px",
          borderRadius: "8px",
          backgroundColor: darkMode ? "#f4f4f4" : "#121212",
          color: darkMode ? "#121212" : "#f4f4f4",
          border: "none",
          cursor: "pointer",
          marginBottom: "20px",
        }} onClick={toggleTheme}>
        {darkMode ? " Light Mode" : " Dark Mode"}
      </button>

      <h1>Mid Page</h1>
      <p>Stored user details:</p>

      <input type="text" value={name} placeholder="name" readOnly style={{ margin: "10px" }} />
      <input type="password" value={password} placeholder="password" readOnly style={{ margin: "10px" }} />

      <br />
      <button 
       type="submit"
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: darkMode ? "#90caf9" : "#1976d2",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}onClick={() => navigate("/back")}>Go to Back Page →</button>
    </div>
  );
}

export default Midpage;
