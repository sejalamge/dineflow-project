import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import Card from "../components/common/Card";
import SearchBar from "../components/common/SearchBar";

import AddOrder from "../components/orders/AddOrder";
import OrdersTable from "../components/orders/OrdersTable";
import OrderSummary from "../components/orders/OrderSummary";
import type { Order } from "../types";

function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");

if (!user) {
  window.location.href = "/";
}
    const saved = localStorage.getItem("orders");

    if (saved) {
      setOrders(JSON.parse(saved));
    }
  }, []);

function addOrder(order: Order) {
  const existing = JSON.parse(localStorage.getItem("orders") || "[]");

  const updated = [...existing, order];

  setOrders(updated);

  localStorage.setItem("orders", JSON.stringify(updated));

  const savedTables = JSON.parse(localStorage.getItem("tables") || "[]");

  const updatedTables = savedTables.map((table: any) =>
    table.id === order.table
      ? { ...table, status: "Occupied" }
      : table
  );

  localStorage.setItem("tables", JSON.stringify(updatedTables));
}

  function deleteOrder(id: number) {
    if (!window.confirm("Delete this order?")) return;

    setOrders((prev) =>
      prev.filter((order) => order.id !== id)
    );
  }

  function updateStatus(
    id: number,
    status: Order["status"]
  ) {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id
          ? {
              ...order,
              status,
            }
          : order
      )
    );
  }

  function generateBill(order: Order) {
  console.log("Bill button clicked");
  console.log(order);

  localStorage.setItem("selectedCustomer", order.customer);
  localStorage.setItem("selectedTable", String(order.table));

  console.log(localStorage.getItem("selectedCustomer"));
  console.log(localStorage.getItem("selectedTable"));

  navigate("/billing");
}

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const customerMatch = order.customer
        .toLowerCase()
        .includes(search.toLowerCase());

      // Support orders that either have an `itemName` property or an `items` array
      const itemText = ((): string => {
        // if itemName exists (older shape), use it
        if ("itemName" in order && typeof (order as any).itemName === "string") {
          return (order as any).itemName;
        }

        // if items array exists, join their names
        const items = (order as any).items;
        if (Array.isArray(items)) {
          return items
            .map((it: any) => (it && (it.name || it.itemName || String(it))) || "")
            .join(" ");
        }

        return "";
      })();

      const itemMatch = itemText.toLowerCase().includes(search.toLowerCase());

      return customerMatch || itemMatch;
    });
  }, [orders, search]);

  const pending = orders.filter((o) => o.status === ("Pending" as Order["status"]))
    .length;

  const preparing = orders.filter(
    (o) => o.status === ("Preparing" as Order["status"]))
    .length;

  const ready = orders.filter((o) => o.status === ("Ready" as Order["status"]))
    .length;

  const served = orders.filter((o) => o.status === ("Served" as Order["status"]))
    .length;

  return (
    <div>
      <h1
        style={{
          marginBottom: 8,
        }}
      >
        Orders
      </h1>

      <p
        style={{
          color: "#6B7280",
          marginBottom: 30,
        }}
      >
        Create, manage and track customer orders.
      </p>

      <OrderSummary
        totalOrders={orders.length}
        pending={pending}
        preparing={preparing}
        ready={ready}
        served={served}
      />

      <Card title="Create New Order">
        <AddOrder onAddOrder={addOrder} />
      </Card>

      <div style={{ height: 25 }} />

      <Card title="Order Management">
        <SearchBar
          value={search}
          onChange={setSearch}
          />
                <div style={{ marginTop: 20 }}>
          <OrdersTable
  orders={filteredOrders}
  onDelete={deleteOrder}
  onStatusChange={updateStatus}
  onGenerateBill={generateBill}
/>
        </div>

        <div
          style={{
            marginTop: 20,
            color: "#6B7280",
            fontSize: 14,
          }}
        >
          Showing {filteredOrders.length} of {orders.length} orders
        </div>
      </Card>
    </div>
  );
}

export default Orders;