import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#F5F7FA",
      }}
    >
      <Sidebar />

      <main
        style={{
          flex: 1,
          padding: "30px",
          overflowY: "auto",
        }}
      >
        <Topbar />

        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;