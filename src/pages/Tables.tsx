import { useEffect, useState } from "react";

import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";

type RestaurantTable = {
  id: number;
  seats: number;
  status: "Available" | "Occupied" | "Reserved";
};

function Tables() {
  const defaultTables: RestaurantTable[] = [
  { id: 1, seats: 4, status: "Available" },
  { id: 2, seats: 2, status: "Occupied" },
  { id: 3, seats: 6, status: "Reserved" },
  { id: 4, seats: 4, status: "Available" },
  { id: 5, seats: 8, status: "Occupied" },
  { id: 6, seats: 4, status: "Available" },
  { id: 7, seats: 2, status: "Reserved" },
  { id: 8, seats: 6, status: "Available" },
];

const [tables, setTables] = useState<RestaurantTable[]>(() => {
  const saved = localStorage.getItem("tables");

  if (!saved) {
    return defaultTables;
  }

  const parsed = JSON.parse(saved);

  return parsed.length ? parsed : defaultTables;
});

useEffect(() => {
  localStorage.setItem("tables", JSON.stringify(tables));
}, [tables]);


  const available = tables.filter(
    (table) => table.status === "Available"
  ).length;

  const occupied = tables.filter(
    (table) => table.status === "Occupied"
  ).length;

  const reserved = tables.filter(
    (table) => table.status === "Reserved"
  ).length;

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
          Tables
        </h1>

        <p
          style={{
            color: "var(--text-light)",
          }}
        >
          Monitor restaurant seating and table availability.
        </p>
      </div>

      {/* Summary */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: 20,
          marginBottom: 30,
        }}
      >
        <Card title="Total Tables">
          <h2>{tables.length}</h2>
        </Card>

        <Card title="Available">
          <h2 style={{ color: "#2E7D32" }}>
            {available}
          </h2>
        </Card>

        <Card title="Occupied">
          <h2>{occupied}</h2>
        </Card>

        <Card title="Reserved">
          <h2>{reserved}</h2>
        </Card>
      </div>

      {/* Tables Grid */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(260px,1fr))",
          gap: 20,
        }}
      >
        {tables.map((table) => (
          <Card key={table.id}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <h2
                style={{
                  margin: 0,
                }}
              >
                Table {table.id}
              </h2>

              {table.status === "Available" && (
                <Badge variant="success">
                  Available
                </Badge>
              )}

              {table.status === "Occupied" && (
                <Badge variant="danger">
                  Occupied
                </Badge>
              )}

              {table.status === "Reserved" && (
                <Badge variant="warning">
                  Reserved
                </Badge>
              )}
            </div>

            <p
              style={{
                color: "var(--text-light)",
                marginBottom: 24,
              }}
            >
              Capacity: <strong>{table.seats} Seats</strong>
            </p>

            <div
              style={{
                display: "flex",
                gap: 10,
              }}
            >
              <Button
  onClick={() =>
    alert(
      `Table ${table.id}\n\nCapacity: ${table.seats} Seats\nStatus: ${table.status}`
    )
  }
>
  View
</Button>

             <select
  value={table.status}
  onChange={(e) => {
    const status = e.target.value as RestaurantTable["status"];

    setTables((prev) =>
      prev.map((t) =>
        t.id === table.id
          ? { ...t, status }
          : t
      )
    );
  }}
>
  <option>Available</option>
  <option>Occupied</option>
  <option>Reserved</option>
</select>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Tables;