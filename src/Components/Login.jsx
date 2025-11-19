import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "admin" && password === "admin123") {
      navigate("/admin");
    } else if (username === "user" && password === "user123") {
      navigate("/user");
    } else {
      alert("Invalid Credentials!");
    }
  };
  const styles = {
  container: {
    width: "300px",
    margin: "100px auto",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    textAlign: "center"
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid gray"
  },
  button: {
    padding: "10px",
    fontSize: "16px",
    border: "none",
    borderRadius: "5px",
    background: "blue",
    color: "white",
    cursor: "pointer"
  }
};


  return (
    <div style={styles.container}>
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Enter Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={styles.input}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={styles.input}
      />

      <button onClick={handleLogin} style={styles.button}>Login</button>
    </div>
  );
}
