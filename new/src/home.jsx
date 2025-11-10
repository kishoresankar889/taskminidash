import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "./Store";

function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setName, setPass, darkMode, toggleTheme } = useStore();
  const navigate = useNavigate();

  const loginHandler = (e) => {
    const { name, value } = e.target;
    if (name === "username") setUsername(value);
    else if (name === "password") setPassword(value);
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      alert("⚠️ Please fill in both username and password!");
      return;
    }

    setName(username);
    setPass(password);
    navigate("/nextpg");
  };

  return (
    <form
      onSubmit={submitHandler}
      style={{
        height: "100vh",
        textAlign: "center",
        backgroundColor: darkMode ? "#121212" : "#f4f4f4",
        color: darkMode ? "#f4f4f4" : "#121212",
        transition: "0.3s",
        paddingTop: "100px",
      }}
    >
      {/* Theme toggle button */}
      <button
        type="button"
        onClick={toggleTheme}
        style={{
          padding: "8px 20px",
          borderRadius: "8px",
          backgroundColor: darkMode ? "#f4f4f4" : "#121212",
          color: darkMode ? "#121212" : "#f4f4f4",
          border: "none",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>

      <h1>Welcome to the Home Page</h1>

      <input
        name="username"
        type="text"
        placeholder="Username"
        onChange={loginHandler}
        value={username}
        style={{
          margin: "10px",
          padding: "8px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
        required
      />
      <br />
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={loginHandler}
        value={password}
        style={{
          margin: "10px",
          padding: "8px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
        required
      />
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
        }}
      >
        Login
      </button>
    </form>
  );
}

export default Home;
