import { Link } from "react-router-dom";
import Card from "../components/common/Card";

const quickLinks = [
  {
    title: "Dashboard",
    description: "View restaurant overview and key metrics.",
    path: "/dashboard",
  },
  {
    title: "Menu",
    description: "Add, edit and manage menu items.",
    path: "/menu",
  },
  {
    title: "Orders",
    description: "Monitor and update customer orders.",
    path: "/orders",
  },
  {
    title: "Billing",
    description: "Generate invoices and manage payments.",
    path: "/billing",
  },
  {
    title: "Tables",
    description: "Track table availability and reservations.",
    path: "/tables",
  },
  {
    title: "Reports",
    description: "Analyze restaurant performance.",
    path: "/reports",
  },
];

function Home() {
  return (
    <div
      style={{
        padding: "35px",
        background: "#F5F5F5",
        minHeight: "100%",
      }}
    >
      {/* Hero Section */}

      <Card>
        <p
          style={{
            color: "#2E7D32",
            fontWeight: 600,
            letterSpacing: "1px",
            marginBottom: "10px",
          }}
        >
          RESTAURANT MANAGEMENT SYSTEM
        </p>

        <h1
          style={{
            margin: 0,
            fontSize: "46px",
            color: "#111827",
          }}
        >
          Welcome to DineFlow
        </h1>

        <p
          style={{
            marginTop: "20px",
            color: "#6B7280",
            lineHeight: "1.8",
            maxWidth: "750px",
            fontSize: "17px",
          }}
        >
          Manage your restaurant operations from one place. Monitor orders,
          update menu items, generate bills, manage tables and analyze business
          performance through a clean and modern dashboard.
        </p>

        <Link
          to="/dashboard"
          style={{
            display: "inline-block",
            marginTop: "30px",
            background: "#2E7D32",
            color: "#fff",
            textDecoration: "none",
            padding: "14px 28px",
            borderRadius: "10px",
            fontWeight: 600,
          }}
        >
          Go to Dashboard
        </Link>
      </Card>

      {/* Quick Access */}

      <h2
        style={{
          marginTop: "45px",
          marginBottom: "20px",
          color: "#111827",
        }}
      >
        Quick Access
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: "22px",
        }}
      >
        {quickLinks.map((item) => (
          <Link
            key={item.title}
            to={item.path}
            style={{ textDecoration: "none" }}
          >
            <Card>
              <h3
                style={{
                  color: "#111827",
                  marginBottom: "12px",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  color: "#6B7280",
                  lineHeight: "1.6",
                  margin: 0,
                }}
              >
                {item.description}
              </p>
            </Card>
          </Link>
        ))}
      </div>

      {/* About */}

      <div style={{ marginTop: "45px" }}>
        <Card title="About DineFlow">
          <p
            style={{
              color: "#6B7280",
              lineHeight: "1.8",
              fontSize: "16px",
              margin: 0,
            }}
          >
            DineFlow is a complete restaurant management platform designed to
            simplify everyday restaurant operations. It helps staff manage
            menus, process customer orders, generate bills, monitor table
            occupancy and view business reports from a single dashboard.
          </p>
        </Card>
      </div>
    </div>
  );
}

export default Home;