import { useEffect, useState } from "react";
import Card from "../components/common/Card";

type Bill = {
  id: number;
  customer: string;
  table: string | number;
  subtotal: number;
  gst: number;
  total: number;
  paidAt: string;
};

function BillHistory() {
  const [bills, setBills] = useState<Bill[]>([]);

  useEffect(() => {
    const savedBills = JSON.parse(
      localStorage.getItem("bills") || "[]"
    );

    setBills(savedBills);
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: 8 }}>Bill History</h1>

      <p
        style={{
          color: "#6B7280",
          marginBottom: 25,
        }}
      >
        View all completed customer bills.
      </p>

      <Card title="Completed Bills">
        {bills.length === 0 ? (
          <p>No completed bills found.</p>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr>
                <th style={th}>Bill ID</th>
                <th style={th}>Customer</th>
                <th style={th}>Table</th>
                <th style={th}>Amount</th>
                <th style={th}>Date</th>
              </tr>
            </thead>

            <tbody>
              {bills.map((bill) => (
                <tr key={bill.id}>
                  <td style={td}>{bill.id}</td>
                  <td style={td}>{bill.customer}</td>
                  <td style={td}>{bill.table}</td>
                  <td style={td}>₹{bill.total.toFixed(2)}</td>
                  <td style={td}>{bill.paidAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}

const th: React.CSSProperties = {
  padding: 12,
  textAlign: "left",
  borderBottom: "1px solid #ddd",
};

const td: React.CSSProperties = {
  padding: 12,
  borderBottom: "1px solid #eee",
};

export default BillHistory;