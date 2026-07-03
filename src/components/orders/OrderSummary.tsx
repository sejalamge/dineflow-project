type OrderSummaryProps = {
  totalOrders: number;
  pending: number;
  preparing: number;
  ready: number;
  served: number;
};

function OrderSummary({
  totalOrders,
  pending,
  preparing,
  ready,
  served,
}: OrderSummaryProps) {
  const cardStyle = (color: string) => ({
    background: color,
    color: "white",
    padding: "20px",
    borderRadius: "12px",
    minWidth: "180px",
    flex: 1,
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  });

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        marginBottom: "25px",
      }}
    >
      <div style={cardStyle("#4CAF50")}>
        <h3>Total Orders</h3>
        <h1>{totalOrders}</h1>
      </div>

      <div style={cardStyle("#FF9800")}>
        <h3>Pending</h3>
        <h1>{pending}</h1>
      </div>

      <div style={cardStyle("#2196F3")}>
        <h3>Preparing</h3>
        <h1>{preparing}</h1>
      </div>

      <div style={cardStyle("#9C27B0")}>
        <h3>Ready</h3>
        <h1>{ready}</h1>
      </div>

      <div style={cardStyle("#4CAF50")}>
        <h3>Served</h3>
        <h1>{served}</h1>
      </div>
    </div>
  );
}

export default OrderSummary;