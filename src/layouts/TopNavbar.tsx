import { useState } from "react";
import "./TopNavbar.css";

function TopNavbar() {
  const [open, setOpen] = useState(false);

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="topbar">
      <div className="left">
        <h2>DineFlow Dashboard</h2>
        <p>{today}</p>
      </div>

      <div className="right">
        <input className="search" placeholder="Search..." />

        {/* 🔔 MUST BE CLICKABLE */}
        <div
          className="notification"
          onClick={() => {
            console.log("clicked"); // debug
            setOpen(!open);
          }}
        >
          🔔
        </div>

        {/* POPUP */}
        {open && (
          <div className="notificationBox">
            <p>No new notifications</p>
          </div>
        )}

        <div className="profile">
          <strong>Administrator</strong>
          <span>Restaurant Admin</span>
        </div>
      </div>
    </header>
  );
}

export default TopNavbar;