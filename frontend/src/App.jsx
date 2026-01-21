import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import StoreOwnerDashboard from "./pages/StoreOwnerDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/store-owner" element={<StoreOwnerDashboard />} />
        <Route
  path="/admin"
  element={
    <PrivateRoute role="ADMIN">
      <AdminDashboard />
    </PrivateRoute>
  }
/>

<Route
  path="/user"
  element={
    <PrivateRoute role="USER">
      <UserDashboard />
    </PrivateRoute>
  }
/>

<Route
  path="/store-owner"
  element={
    <PrivateRoute role="STORE_OWNER">
      <StoreOwnerDashboard />
    </PrivateRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
