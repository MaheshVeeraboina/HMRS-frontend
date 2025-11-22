import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  if (!loggedIn)
    return (
      <>
        <Login onLogin={() => setLoggedIn(true)} />
        <hr />
        <Register />
      </>
    );

  return <Dashboard />;
}

export default App;
