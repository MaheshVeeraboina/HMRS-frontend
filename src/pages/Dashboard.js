import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function Dashboard() {
  const token = localStorage.getItem("token");

  const [employees, setEmployees] = useState([]);
  const [teams, setTeams] = useState([]);
  const [userId, setUserId] = useState("");
  const [teamId, setTeamId] = useState("");

  useEffect(() => {
    loadEmployees();
    loadTeams();
  }, []);

  const loadEmployees = async () => {
    const result = await api("/employees/", "GET", null, token);
    setEmployees(result);
  };

  const loadTeams = async () => {
    const result = await api("/teams/", "GET", null, token);
    setTeams(result);
  };

  const assignTeam = async () => {
    const result = await api(
      "/assign/",
      "POST",
      { userId: Number(userId), teamId: Number(teamId) },
      token
    );

    alert(result);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Dashboard</h1>

      <h2>Employees</h2>
      <ul>
        {employees.map((e) => (
          <li key={e.userId}>{e.name} — {e.email}</li>
        ))}
      </ul>

      <h2>Teams</h2>
      <ul>
        {teams.map((t) => (
          <li key={t.teamId}>{t.teamName}</li>
        ))}
      </ul>

      <h2>Assign Employee to Team</h2>
      <input
        placeholder="User ID"
        onChange={(e) => setUserId(e.target.value)}
      /><br/><br/>
      <input
        placeholder="Team ID"
        onChange={(e) => setTeamId(e.target.value)}
      /><br/><br/>
      <button onClick={assignTeam}>Assign</button>
    </div>
  );
}
