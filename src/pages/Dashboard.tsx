import DashboardCard from "../components/dashboard/DashboardCard";
import SalesChart from "../components/dashboard/SalesChart";
import RecentOrders from "../components/dashboard/RecentOrders";
import Card from "../components/common/Card";

function Dashboard() {
  return (
    <div>
      <div style={{ marginBottom: "30px" }}>
        <h1
          style={{
            fontSize: "34px",
            color: "var(--text)",
            marginBottom: "8px",
          }}
        >
          Dashboard
        </h1>

        <p
          style={{
            color: "var(--text-light)",
            fontSize: "16px",
          }}
        >
          Welcome back. Here's an overview of your restaurant today.
        </p>
      </div>

      {/* KPI Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
          gap: "20px",
        }}
      >
        <DashboardCard
          title="Today's Revenue"
          value="₹24,580"
          subtitle="+12% from yesterday"
        />

        <DashboardCard
          title="Orders Today"
          value="128"
          subtitle="18 currently active"
        />

        <DashboardCard
          title="Customers"
          value="86"
          subtitle="Dining & Takeaway"
        />

        <DashboardCard
          title="Available Tables"
          value="12 / 20"
          subtitle="8 occupied"
        />
      </div>

      {/* Sales Chart */}

      <div style={{ marginTop: "30px" }}>
        <Card title="Sales Overview">
          <SalesChart />
        </Card>
      </div>

      {/* Bottom Section */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <RecentOrders />

        <Card title="Popular Menu Items">
          <div style={{ display: "grid", gap: "18px" }}>
            {[
              { item: "Margherita Pizza", sold: 68 },
              { item: "Veg Burger", sold: 54 },
              { item: "Cold Coffee", sold: 41 },
              { item: "Chicken Biryani", sold: 37 },
            ].map((food) => (
              <div key={food.item}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}
                >
                  <span>{food.item}</span>
                  <strong>{food.sold}</strong>
                </div>

                <div
                  style={{
                    height: "8px",
                    background: "#e5e7eb",
                    borderRadius: "999px",
                  }}
                >
                  <div
                    style={{
                      width: `${food.sold}%`,
                      height: "100%",
                      background: "var(--primary)",
                      borderRadius: "999px",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Dashboard;