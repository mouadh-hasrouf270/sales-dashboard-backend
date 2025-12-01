import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";

function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
  console.log("LoggedIn:", loggedIn);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setLoggedIn(false);
  };

  return (
    <div className="App">
      {loggedIn && <Navbar onLogout={handleLogout} />}
      {loggedIn ? <Dashboard /> : <Login setLoggedIn={setLoggedIn} />}
    </div>
  );
}

export default App;
