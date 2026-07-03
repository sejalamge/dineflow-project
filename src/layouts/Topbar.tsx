import { useNavigate } from "react-router-dom";

function Topbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  function handleLogout() {
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "25px",
        padding: "15px 20px",
        background: "#ffffff",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      <div>
        <h2
          style={{
            margin: 0,
            fontSize: "24px",
            color: "#1f2937",
          }}
        >
          DineFlow Restaurant Management
        </h2>

        <p
          style={{
            margin: "5px 0 0",
            color: "#6b7280",
          }}
        >
          Welcome, {user.name || "User"} 👋
        </p>
      </div>

      <button
        onClick={handleLogout}
        style={{
          padding: "10px 18px",
          background: "#ef4444",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Topbar;