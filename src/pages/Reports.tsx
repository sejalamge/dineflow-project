import Card from "../components/common/Card";

import RevenueChart from "../components/charts/RevenueChart";
import SalesChart from "../components/charts/SalesChart";
import CategoryChart from "../components/charts/CategoryChart";

import type { MenuItem } from "../types";

function Reports() {
  const menuItems: MenuItem[] = JSON.parse(
    localStorage.getItem("menuItems") || "[]"
  );

  const totalItems = menuItems.length;

  const availableItems = menuItems.filter(
    (item) => item.status === "Available"
  ).length;

  const outOfStock = menuItems.filter(
    (item) => item.status === "Out of Stock"
  ).length;

  const categories = new Set(
    menuItems.map((item) => item.category)
  ).size;

  const todayRevenue = 24750;
  const monthlyRevenue = 425600;
  const todayOrders = 36;
  const averageBill = 687;

  return (
    <div>
      {/* Header */}

      <div style={{ marginBottom: 30 }}>
        <h1
          style={{
            fontSize: 34,
            marginBottom: 8,
            color: "var(--text)",
          }}
        >
          Reports
        </h1>

        <p
          style={{
            color: "var(--text-light)",
          }}
        >
          Restaurant analytics and business performance.
        </p>
      </div>

      {/* KPI Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: 20,
          marginBottom: 30,
        }}
      >
        <Card title="Today's Revenue">
          <h2 style={{ color: "#2E7D32" }}>
            ₹{todayRevenue.toLocaleString()}
          </h2>
        </Card>

        <Card title="Monthly Revenue">
          <h2>₹{monthlyRevenue.toLocaleString()}</h2>
        </Card>

        <Card title="Orders Today">
          <h2>{todayOrders}</h2>
        </Card>

        <Card title="Average Bill">
          <h2>₹{averageBill}</h2>
        </Card>
      </div>

      {/* Charts */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 20,
          marginBottom: 20,
        }}
      >
        <Card title="Revenue Trend">
          <RevenueChart />
        </Card>

        <Card title="Orders by Category">
          <CategoryChart />
        </Card>
      </div>

      <Card title="Weekly Sales">
        <SalesChart />
      </Card>

      {/* Inventory */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: 20,
          marginTop: 25,
        }}
      >
        <Card title="Menu Items">
          <h2>{totalItems}</h2>
        </Card>

        <Card title="Available">
          <h2 style={{ color: "#2E7D32" }}>
            {availableItems}
          </h2>
        </Card>

        <Card title="Out of Stock">
          <h2 style={{ color: "#DC2626" }}>
            {outOfStock}
          </h2>
        </Card>

        <Card title="Categories">
          <h2>{categories}</h2>
        </Card>
      </div>
    </div>
  );
}

export default Reports;