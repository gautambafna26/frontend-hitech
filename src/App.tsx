import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage/LoginPage";
import Layout from "./components/Layout/Layout";
import Dashboard from "./pages/Dashboard/Dashboard";
import InventoryManagement from "./pages/InventoryManagement/InventoryManagement";
import Customers from "./pages/Customers/Customers";
import Enquiry from "./pages/Enquiry/Enquiry";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login Route */}
        <Route path="/" element={<LoginPage />} />

        {/* Protected Routes with Layout */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/inventory" element={<InventoryManagement />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/enquiry" element={<Enquiry />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
