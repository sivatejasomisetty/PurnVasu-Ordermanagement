// import InventoryImg from "../assets/landingpage/inventory.png";
// import MenuImg from "../assets/landingpage/menu.png";
// import FinancialImg from "../assets/landingpage/finance.png";
// import OrdersImg from "../assets/landingpage/order.png";
import { useNavigate } from "react-router-dom";
import Header from "./header.jsx"
import Footer from "./footer.jsx"

import "./dashboard.css";

const Dashboard = () => {
    const navigate= useNavigate();
  return (
    <div>
    <Header/>
    <div className="landing-container-">
      <div className="content-">
        <div>
            <h2 style={{marginBottom:'10px', color : '#43A047'}}> Simplifying restaurant management</h2>
            <h2 >one click at a time</h2>
        </div>

        <div className="cards-">
          <div className="card-">
            {/* <img src={MenuImg} alt="MenuIcon" /> */}
            <h3>Menu</h3>
            <p>Keep dishes, categories, and promotions updated.</p>
            <button onClick={()=>{navigate('*')}}>Open</button>
          </div>

          <div className="card-">
            {/* <img src={FinancialImg} alt="Financial" /> */}
            <h3>Financial</h3>
            <p>Handle transactions, generate bills, and access reports.</p>
            <button onClick={()=>{navigate('*')}}>Open</button>
          </div>

          <div className="card-">
            {/* <img src={OrdersImg} alt="Orders" /> */}
            <h3>Orders</h3>
            <p>Track live orders and view history in real time.</p>
            <button onClick={()=>{navigate('/orders')}}>Open</button>
          </div>

          <div className="card-">
            {/* <img src={InventoryImg} alt="Inventory" /> */}
            <h3>Inventory</h3>
            <p>Monitor stock levels and receive low-stock alerts.</p>
            <button onClick={()=>{navigate('/inventory')}}>Open</button>
          </div>
        </div>
      </div>
    </div>
    <Footer />
    </div>

  );
};

export default Dashboard;