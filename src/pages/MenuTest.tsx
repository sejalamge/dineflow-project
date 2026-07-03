import { useEffect, useState } from "react";
import axios from "axios";

export default function MenuTest() {
  const [data, setData] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/api/menu")
      .then((res) => {
        console.log("SUCCESS:", res.data);
        setData(res.data);
      })
      .catch((err) => {
        console.log("ERROR:", err);
        setError("API FAILED");
      });
  }, []);

  if (error) return <h1>{error}</h1>;

  return (
    <div style={{ padding: 20 }}>
      <h1>MENU TEST PAGE</h1>

      {data.length === 0 ? (
        <p>Loading or empty</p>
      ) : (
        data.map((item) => (
          <div key={item._id}>
            {item.name} - ₹{item.price}
          </div>
        ))
      )}
    </div>
  );
}