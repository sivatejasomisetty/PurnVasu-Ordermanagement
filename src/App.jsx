import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import Ordermanagement from "./ordermanagement";
import Inventory from "./inventorymanagement"
import Dashboard from "./dashboard";
import Header from "./header";
import Footer from "./footer";
function App() {
  return (
    <div>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/orders" element={<Ordermanagement />} />
          <Route path="/inventory" element={<Inventory />} />
          {/* <Route path="/finance" element={<FinancialManagement />} />
          <Route path="/menu" element={<MenuManagement />} />
          <Route path="/update" element={<Update />} />
          <Route path="/ads" element={<Ads />} /> */}

          {/* <Route path="/welcome" element={<WelcomeLogin />} /> */}
          {/* <Route path="/promotions" element={<Promotionpage />} /> */}
          {/* <Route path="/menu" element={<MenuManagement />} /> */}
          {/* <Route path="/menu/login" element={<Menulogin />} /> */}
          {/* <Route path="/inventory/login" element={<Inventorylogin />} /> */}
          {/* <Route path="/finance/login" element={<Financelogin />} /> */}

          <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
    </div>
  );
}

export default App;