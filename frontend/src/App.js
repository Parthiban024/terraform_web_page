import React, { useState } from "react";
import UserComponent from "./UserComponent";
import AdminComponent from "./AdminComponent";

function App() {
  const [currentView, setCurrentView] = useState("user");

  return (
    <div>
      <div className="header">
        <div className="container">
          <h1>Quote Request System</h1>
          <div className="nav">
            <button
              className={currentView === "user" ? "active" : ""}
              onClick={() => setCurrentView("user")}
            >
              Request Quote
            </button>
            <button
              className={currentView === "admin" ? "active" : ""}
              onClick={() => setCurrentView("admin")}
            >
              Admin Panel
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        {currentView === "user" && <UserComponent />}
        {currentView === "admin" && <AdminComponent />}
      </div>
    </div>
  );
}

export default App;
