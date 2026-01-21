import { useEffect, useState } from "react";
import api from "../services/api";

export default function StoreOwnerDashboard() {
  const token = localStorage.getItem("token");
  const [data, setData] = useState({ ratings: [], avg: 0 });

  useEffect(() => {
    api.get("/store-owner/ratings", {
      headers: { Authorization: `Bearer ${token}` },
    }).then(res => setData(res.data));
  }, []);

  return (
    <div>
      <h2>Store Owner Dashboard</h2>
      <p>Average Rating: {data.avg.toFixed(1)}</p>

      {data.ratings.map(r => (
        <p key={r.id}>
          {r.user.name} rated {r.value}
        </p>
      ))}
    </div>
  );
}
