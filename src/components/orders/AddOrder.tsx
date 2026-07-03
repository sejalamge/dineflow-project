import Button from "../common/Button";
import { useEffect, useState } from "react";
import type { Order, MenuItem } from "../../types";
type AddOrderProps = {
  onAddOrder: (order: Order) => void;
};

function AddOrder({ onAddOrder }: AddOrderProps) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [customer, setCustomer] = useState("");
  const [table, setTable] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [itemId, setItemId] = useState<string>("");
  const [orderItems, setOrderItems] = useState<
  {
    id: number;
    name: string;
    qty: number;
    price: number;
  }[]
>([]);
  useEffect(() => {
    const saved = localStorage.getItem("menuItems");

    if (saved) {
      setMenuItems(JSON.parse(saved));
    }
  }, []);

  const selectedItem = menuItems.find((item) => item.id === Number(itemId));

  const total = selectedItem ? selectedItem.price * quantity : 0;
  function handleAddItem() {
  if (!selectedItem) return;

  setOrderItems((prev) => {
    const existing = prev.find(
      (item) => item.id === selectedItem.id
    );

    if (existing) {
      return prev.map((item) =>
        item.id === selectedItem.id
          ? {
              ...item,
              qty: item.qty + quantity,
            }
          : item
      );
    }

    return [
      ...prev,
      {
        id: selectedItem.id,
        name: selectedItem.name,
        qty: quantity,
        price: selectedItem.price,
      },
    ];
  });

  setItemId("");
  setQuantity(1);
}
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!customer || !table || orderItems.length === 0) return;

onAddOrder({
  id: Date.now(),
  customer,
  table: Number(table),
  items: orderItems,
  status: "Pending",
});

    setCustomer("");
    setTable("");
    setItemId("");
    setQuantity(1);
    setOrderItems([]);
  }

  return (
  <>
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: "15px",
        marginBottom: "25px",
      }}
    >
      <input
        placeholder="Customer Name"
        value={customer}
        onChange={(e) => setCustomer(e.target.value)}
      />

      <input
        placeholder="Table No."
        value={table}
        onChange={(e) => setTable(e.target.value)}
      />

      <select
        value={itemId}
        onChange={(e) => setItemId(e.target.value)}
      >
        <option value="">Select Item</option>

        {menuItems
          .filter((item) => item.status === "Available")
          .map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} (₹{item.price})
            </option>
          ))}
      </select>

      <input
        type="number"
        min={1}
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      />

      <input value={`₹${total}`} readOnly />

      <Button
        type="button"
        onClick={handleAddItem}
      >
        Add Item
      </Button>

      <Button type="submit">
        Create Order
      </Button>
    </form>

    {orderItems.length > 0 && (
      <div
        style={{
          marginTop: 20,
          border: "1px solid #ddd",
          borderRadius: 8,
          padding: 15,
        }}
      >
        <h3>Current Order</h3>

        {orderItems.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span>
              {item.name} × {item.qty}
            </span>

            <strong>₹{item.price * item.qty}</strong>
          </div>
        ))}

        <hr />

        <h3>
          Total ₹
          {orderItems.reduce(
            (sum, item) => sum + item.price * item.qty,
            0
          )}
        </h3>
      </div>
    )}
  </>
);
}

export default AddOrder;