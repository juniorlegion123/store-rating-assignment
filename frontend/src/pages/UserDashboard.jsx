import { useEffect, useState } from "react";
import api from "../services/api";

export default function UserDashboard() {
  const token = localStorage.getItem("token");
  const [stores, setStores] = useState([]);

  useEffect(() => {
    api.get("/user/stores", {
      headers: { Authorization: `Bearer ${token}` },
    }).then(res => setStores(res.data));
  }, []);

  const rateStore = (storeId, value) => {
    api.post(
      "/user/rate",
      { storeId, value },
      { headers: { Authorization: `Bearer ${token}` } }
    ).then(() => alert("Rated successfully"));
  };

  return (
    <div>
      <h2>User Dashboard</h2>

      {stores.map(store => (
        <div key={store.id}>
          <h4>{store.name}</h4>
          <p>{store.address}</p>
          <p>Rating: {store.rating.toFixed(1)}</p>
          <button onClick={() => rateStore(store.id, 5)}>⭐ Rate 5</button>
        </div>
      ))}
    </div>
  );
}
