import React, { useState } from "react";
import { api } from "../api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");

  const handleRegister = async () => {
    const result = await api("/register/", "POST", {
      name,
      email,
      password,
      role,
    });

    alert(result);
  };

  return (
    <div style={{ width: "300px", margin: "auto", marginTop: "50px" }}>
      <h2>Register</h2>
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} /><br/><br/>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} /><br/><br/>
      <input type="password" placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      /><br/><br/>
      <select onChange={(e) => setRole(e.target.value)}>
        <option value="employee">Employee</option>
        <option value="admin">Admin</option>
      </select><br/><br/>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}
