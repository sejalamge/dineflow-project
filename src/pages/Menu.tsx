import { useEffect, useState } from "react";
import axios from "axios";

export default function Menu() {
  const [menuItems, setMenuItems] = useState<any[]>([]);

  useEffect(() => {
  console.log("MENU PAGE LOADED");

  axios
    .get("http://127.0.0.1:5000/api/menu")
    .then((res) => {
      console.log("API RAW RESPONSE:", res);
      console.log("API DATA ONLY:", res.data);

      setMenuItems(res.data);

      console.log("STATE AFTER SET:", res.data);
    })
    .catch((err) => {
      console.log("API ERROR:", err);
    });
}, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>MENU PAGE</h1>

      {menuItems.length === 0 ? (
        <p>No items found</p>
      ) : (
        menuItems.map((item) => (
          <div
            key={item._id}
            style={{
              padding: 10,
              margin: 10,
              border: "1px solid #ccc",
            }}
          >
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <p>{item.category}</p>
          </div>
        ))
      )}
    </div>
  );
}