import type { Order } from "../../types";

interface OrdersTableProps {
  orders: Order[];
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: Order["status"]) => void;
  onGenerateBill: (order: Order) => void;
}

function OrdersTable({
  orders,
  onDelete,
  onStatusChange,
  onGenerateBill,
}: OrdersTableProps) {

  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        background: "white",
      }}
    >
      <thead>
        <tr>
          <th style={{ padding: "10px", border: "1px solid #ddd" }}>Customer</th>
          <th style={{ border: "1px solid #ddd", textAlign: "center" }}>Table</th>
          <th style={{ border: "1px solid #ddd", textAlign: "center" }}>Items</th>
          <th style={{ border: "1px solid #ddd", textAlign: "center" }}>Quantity</th>
          <th style={{ border: "1px solid #ddd", textAlign: "center" }}>Total</th>
          <th style={{ border: "1px solid #ddd", textAlign: "center" }}>Status</th>
          <th style={{ border: "1px solid #ddd", textAlign: "center" }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id}>
            <td style={{ padding: "10px", border: "1px solid #ddd" }}>
              {order.customer}
            </td>

  <td style={{ border: "1px solid #ddd", textAlign: "center" }}>
    {order.table}
  </td>

  <td style={{ border: "1px solid #ddd", textAlign: "center" }}>
    {order.items.map((item) => item.name).join(", ")}
  </td>

  <td style={{ border: "1px solid #ddd", textAlign: "center" }}>
    {order.items.reduce((sum, item) => sum + item.qty, 0)}
  </td>

  <td style={{ border: "1px solid #ddd", textAlign: "center" }}>
    ₹{order.items.reduce((sum, item) => sum + item.price * item.qty, 0)}
  </td>

  <td style={{ border: "1px solid #ddd", textAlign: "center" }}>
    <select
      value={order.status}
      onChange={(e) =>
        onStatusChange(order.id, e.target.value as Order["status"])
      }
    >
      <option>Pending</option>
      <option>Preparing</option>
      <option>Ready</option>
      <option>Served</option>
    </select>
  </td>

  <td style={{ border: "1px solid #ddd", textAlign: "center" }}>
    <div
      style={{
        display: "flex",
        gap: "8px",
        justifyContent: "center",
      }}
    >
      <button
        onClick={() => onGenerateBill(order)}
        style={{
          background: "#2563eb",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Bill
      </button>

      <button
        onClick={() => onDelete(order.id)}
        style={{
          background: "#ef4444",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Delete
      </button>
    </div>
  </td>
</tr>
        ))}
      </tbody>
    </table>
  );
}

export default OrdersTable;