import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Menu from "./pages/Menu";
import Orders from "./pages/Orders";
import Billing from "./pages/Billing";
import Tables from "./pages/Tables";
import Reports from "./pages/Reports";
import BillHistory from "./pages/BillHistory";
import Review from "./pages/Review";
import MenuTest from "./pages/MenuTest";

import Login from "./pages/Login";
import SignUp from "./pages/SignUp";

function App() {
  return (
    <Routes>
      {/* Authentication */}
      <Route path="/" element={<SignUp />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      {/* Main Application */}
      <Route path="/app" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="home" element={<Home />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="menu" element={<Menu />} />
        <Route path="orders" element={<Orders />} />
        <Route path="billing" element={<Billing />} />
        <Route path="tables" element={<Tables />} />
        <Route path="reports" element={<Reports />} />
        <Route path="bill-history" element={<BillHistory />} />
        <Route path="review" element={<Review />} />
        <Route path="menutest" element={<MenuTest />} />
      </Route>

      {/* Optional: Handle unknown URLs */}
      <Route path="*" element={<SignUp />} />
    </Routes>
  );
}

export default App;