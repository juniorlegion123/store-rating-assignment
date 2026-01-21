import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminDashboard() {
  const token = localStorage.getItem("token");

  const [stats, setStats] = useState({});
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "STORE_OWNER",
  });

  const [store, setStore] = useState({
    name: "",
    email: "",
    address: "",
    ownerId: "",
  });

  useEffect(() => {
    api.get("/admin/stats", {
      headers: { Authorization: `Bearer ${token}` },
    }).then(res => setStats(res.data));
  }, []);

  const addUser = async () => {
    await api.post("/admin/user", user, {
      headers: { Authorization: `Bearer ${token}` },
    });
    alert("User added");
  };

  const addStore = async () => {
    await api.post("/admin/store", store, {
      headers: { Authorization: `Bearer ${token}` },
    });
    alert("Store added");
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <h3>Stats</h3>
      <p>Users: {stats.users}</p>
      <p>Stores: {stats.stores}</p>
      <p>Ratings: {stats.ratings}</p>

      <hr />

      <h3>Add Store Owner</h3>
      <input placeholder="Name" onChange={e => setUser({...user, name: e.target.value})}/>
      <input placeholder="Email" onChange={e => setUser({...user, email: e.target.value})}/>
      <input placeholder="Password" type="password" onChange={e => setUser({...user, password: e.target.value})}/>
      <input placeholder="Address" onChange={e => setUser({...user, address: e.target.value})}/>
      <button onClick={addUser}>Add Store Owner</button>

      <hr />

      <h3>Add Store</h3>
      <input placeholder="Store Name" onChange={e => setStore({...store, name: e.target.value})}/>
      <input placeholder="Store Email" onChange={e => setStore({...store, email: e.target.value})}/>
      <input placeholder="Address" onChange={e => setStore({...store, address: e.target.value})}/>
      <input placeholder="Owner ID" onChange={e => setStore({...store, ownerId: Number(e.target.value)})}/>
      <button onClick={addStore}>Add Store</button>
    </div>
  );
}
