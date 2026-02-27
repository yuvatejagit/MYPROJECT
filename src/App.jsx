import React from "react";
import Dashboard from "./pages/DashBoard";
import "./App.css";

function App() {
  return (
    <>
      {/* Header */}
      <div className="header">Royal Audit Dashboard</div>

      {/* Sidebar + Main */}
      <div className="dashboard-container">
        {/* Sidebar Navigation */}
        <div className="sidebar">
          <a href="#">Dashboard</a>
          <a href="#">Activity Logs</a>
          <a href="#">Users</a>
          <a href="#">Settings</a>
        </div>

        {/* Main Content */}
        <div className="main-content">
          <Dashboard />
        </div>
      </div>
    </>
  );
}

export default App;