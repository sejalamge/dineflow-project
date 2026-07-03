import { useEffect, useState } from "react";
import Button from "../common/Button";
import type { MenuItem } from "../../types";

type AddMenuItemProps = {
  onAddItem: (item: any) => void;
  editingItem: MenuItem | null;
  onUpdateItem: (item: MenuItem) => void;
};

function AddMenuItem({
  onAddItem,
  editingItem,
  onUpdateItem,
}: AddMenuItemProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("Available");

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setCategory(editingItem.category);
      setPrice(String(editingItem.price));
      setStatus(editingItem.status);
    } else {
      setName("");
      setCategory("");
      setPrice("");
      setStatus("Available");
    }
  }, [editingItem]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!name || !category || !price) {
      alert("Please fill all fields");
      return;
    }

    const item = {
      name,
      category,
      price: Number(price),
      status,
    };

    if (editingItem) {
      onUpdateItem({
        id: editingItem.id,
        ...item,
      });
    } else {
      onAddItem(item);
    }

    setName("");
    setCategory("");
    setPrice("");
    setStatus("Available");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" />
      <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Available</option>
        <option>Out of Stock</option>
      </select>

      <Button type="submit">
        {editingItem ? "Update" : "Add"}
      </Button>
    </form>
  );
}

export default AddMenuItem;