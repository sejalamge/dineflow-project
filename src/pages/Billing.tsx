import { useEffect, useMemo, useState } from "react";
import Card from "../components/common/Card";
import type { Order } from "../types";
import { useNavigate } from "react-router-dom";

function Billing() {
  const [orders, setOrders] = useState<Order[]>([]);
  const navigate = useNavigate();
  const selectedCustomer =
    localStorage.getItem("selectedCustomer") || "";
  const selectedTable =
    localStorage.getItem("selectedTable") || "";

  const billOrders = useMemo(() => {
    return orders.filter(
      (order) =>
        order.customer === selectedCustomer &&
        order.table === Number(selectedTable)
    );
  }, [orders, selectedCustomer, selectedTable]);

  console.log("Orders:", orders);
  console.log("Selected Customer:", selectedCustomer);
  console.log("Selected Table:", selectedTable);
  console.log("FILTER DEBUG:", {
    orders,
    selectedCustomer,
    selectedTable,
    billOrders,
  });
useEffect(() => {
  try {
    const saved = localStorage.getItem("orders");

    if (!saved) return;

    const parsed = JSON.parse(saved);

    // safety check: ensure it's array
    if (Array.isArray(parsed)) {
      setOrders(parsed);
    } else {
      console.error("Orders data is not an array");
      setOrders([]);
    }
  } catch (err) {
    console.error("Error reading orders:", err);
    setOrders([]);
  }
}, []);

if (!selectedCustomer || !selectedTable) {
  return (
    <div style={{ padding: 30 }}>
      <h2>Billing</h2>
      <p>Please select a customer and table first.</p>
    </div>
  );
}

 const subtotal = billOrders.reduce((sum, order) => {
  const orderTotal = (order.items || []).reduce(
    (s, item) => s + (item.price || 0) * (item.qty || 1),
    0
  );

  return sum + orderTotal;
}, 0);

  const gst = subtotal * 0.05;
  const grandTotal = subtotal + gst;

  if (billOrders.length === 0) {
    return (
      <div style={{ padding: 30 }}>
        <h2>Billing</h2>
        <p>No bill selected.</p>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ marginBottom: 8 }}>Customer Bill</h1>

      <p style={{ color: "#6B7280", marginBottom: 25 }}>
        Generate customer invoice
      </p>

      <Card title="Invoice">
        <div
          style={{
            marginBottom: 25,
            padding: 15,
            background: "#F9FAFB",
            borderRadius: 10,
          }}
        >
          <h3 style={{ margin: 0 }}>
            Customer : {selectedCustomer}
          </h3>

          <p style={{ marginTop: 10 }}>
            Table : {selectedTable}
          </p>
        </div>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th style={th}>Item</th>
              <th style={th}>Qty</th>
              <th style={th}>Amount</th>
            </tr>
          </thead>

<tbody>
  {billOrders.flatMap((order) =>
    order.items.map((item, index) => (
      <tr key={`${order.id}-${index}`}>
        <td style={td}>{item.name}</td>

        <td style={td}>{item.qty}</td>

        <td style={td}>₹{item.price * item.qty}</td>
      </tr>
    ))
  )}
</tbody>
        </table>

        <hr style={{ margin: "25px 0" }} />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <span>Subtotal</span>

          <strong>₹{subtotal}</strong>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <span>GST (5%)</span>

          <strong>₹{gst.toFixed(2)}</strong>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            marginTop: 25,
          }}
        >
          <strong>Grand Total</strong>

          <strong>₹{grandTotal.toFixed(2)}</strong>
        </div>

        <div
  style={{
    marginTop: 30,
    display: "flex",
    gap: 15,
  }}
>
 <button
onClick={() => {
  // Save bill history
  const bills = JSON.parse(localStorage.getItem("bills") || "[]");

  bills.push({
    id: Date.now(),
    customer: selectedCustomer,
    table: selectedTable,
    items: billOrders,
    subtotal,
    gst,
    total: grandTotal,
    paidAt: new Date().toLocaleString(),
  });

  localStorage.setItem("bills", JSON.stringify(bills));

  // Remove paid orders from active orders
  const remainingOrders = orders.filter(
    (order) =>
      !(
        order.customer === selectedCustomer &&
        String(order.table) === selectedTable
      )
  );

  localStorage.setItem(
    "orders",
    JSON.stringify(remainingOrders)
  );

// Make the table available again
const savedTables = JSON.parse(
  localStorage.getItem("tables") || "[]"
);

const updatedTables = savedTables.map((table: any) =>
  Number(table.id) === Number(selectedTable)
    ? {
        ...table,
        status: "Available",
      }
    : table
);

localStorage.setItem(
  "tables",
  JSON.stringify(updatedTables)
);

  alert("Payment Successful");

  navigate("/review");
}}
  style={{
    background: "#2563EB",
    color: "#fff",
    border: "none",
    padding: "12px 24px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  }}
>
  Complete Payment
</button>

  <button
    onClick={() => window.print()}
    style={{
      background: "#E5E7EB",
      color: "#111827",
      border: "none",
      padding: "12px 24px",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
    }}
  >
    Print Bill
  </button>
        </div>
      </Card>
    </div>
  );
}

const th: React.CSSProperties = {
  padding: 14,
  borderBottom: "1px solid #ddd",
  textAlign: "left",
};

const td: React.CSSProperties = {
  padding: 14,
  borderBottom: "1px solid #eee",
};

export default Billing;