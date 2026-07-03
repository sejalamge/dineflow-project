import Card from "../common/Card";
import Badge from "../common/Badge";

function RecentOrders() {
  const orders = [
    {
      id: "#1001",
      customer: "Rahul",
      table: "Table 2",
      total: "₹850",
      status: "Preparing",
    },
    {
      id: "#1002",
      customer: "Priya",
      table: "Table 5",
      total: "₹560",
      status: "Ready",
    },
    {
      id: "#1003",
      customer: "Amit",
      table: "Table 1",
      total: "₹1240",
      status: "Served",
    },
    {
      id: "#1004",
      customer: "Sneha",
      table: "Table 4",
      total: "₹430",
      status: "Preparing",
    },
  ];

  const getBadge = (status: string) => {
    switch (status) {
      case "Ready":
        return <Badge variant="success">Ready</Badge>;

      case "Preparing":
        return <Badge variant="warning">Preparing</Badge>;

      case "Served":
        return <Badge variant="neutral">Served</Badge>;

      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <Card title="Recent Orders">
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr
            style={{
              borderBottom: "1px solid #e5e7eb",
              color: "var(--text-light)",
              fontSize: "14px",
              textAlign: "left",
            }}
          >
            <th style={{ paddingBottom: "12px" }}>Order</th>
            <th style={{ paddingBottom: "12px" }}>Customer</th>
            <th style={{ paddingBottom: "12px" }}>Table</th>
            <th style={{ paddingBottom: "12px" }}>Total</th>
            <th style={{ paddingBottom: "12px" }}>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr
              key={order.id}
              style={{
                borderBottom: "1px solid #f3f4f6",
              }}
            >
              <td style={{ padding: "18px 0" }}>{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.table}</td>
              <td>{order.total}</td>
              <td>{getBadge(order.status)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

export default RecentOrders;