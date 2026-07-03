import {
  LayoutDashboard,
  UtensilsCrossed,
  ClipboardList,
  CreditCard,
  TableProperties,
  BarChart3,
  Home,
  UserCircle2,
  Receipt,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navItems = [
  {
    name: "Home",
    path: "/",
    icon: Home,
  },
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Menu",
    path: "/menu",
    icon: UtensilsCrossed,
  },
  {
    name: "Orders",
    path: "/orders",
    icon: ClipboardList,
  },
  {
    name: "Billing",
    path: "/billing",
    icon: CreditCard,
  },
  {
  name: "Bill History",
  path: "/bill-history",
  icon: Receipt,
},
  {
    name: "Tables",
    path: "/tables",
    icon: TableProperties,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: BarChart3,
  },
];

function Sidebar() {
  return (
    <aside
      style={{
        width: "260px",
        background: "#111827",
        color: "#fff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRight: "1px solid #1F2937",
      }}
    >
      <div>
        {/* Logo */}

        <div
          style={{
            padding: "30px 24px",
            borderBottom: "1px solid #1F2937",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "28px",
              fontWeight: 700,
              color: "#fff",
            }}
          >
            DineFlow
          </h1>

          <p
            style={{
              marginTop: "6px",
              color: "#9CA3AF",
              fontSize: "14px",
            }}
          >
            Restaurant Management
          </p>
        </div>

        {/* Navigation */}

        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            padding: "20px 14px",
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                style={({ isActive }) => ({
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "14px 16px",
                  borderRadius: "12px",
                  textDecoration: "none",
                  color: isActive ? "#FFFFFF" : "#D1D5DB",
                  background: isActive ? "#2E7D32" : "transparent",
                  transition: "0.2s",
                  fontWeight: isActive ? 600 : 500,
                })}
              >
                <Icon size={20} />

                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* User */}

      <div
        style={{
          padding: "22px",
          borderTop: "1px solid #1F2937",
          display: "flex",
          alignItems: "center",
          gap: "14px",
        }}
      >
        <UserCircle2
          size={42}
          color="#9CA3AF"
        />

        <div>
          <div
            style={{
              fontWeight: 600,
            }}
          >
            Admin
          </div>

          <div
            style={{
              color: "#9CA3AF",
              fontSize: "13px",
            }}
          >
            Restaurant Manager
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;