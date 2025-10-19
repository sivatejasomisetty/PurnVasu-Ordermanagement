import React, { useState } from "react";
import './inventorymanagement.css';
import { useNavigate } from "react-router-dom";
export default function Inventory() {
      const navigate= useNavigate();
  return (
    <div >
       <button onClick={()=>{navigate('/')}} type="button" id="back">Back</button>
        <p id="heading" style={{ fontSize: "20px" }}>
          <span style={{fontSize:"32px"}}> Inventory Management</span>
        </p>
        <div id="container">
          <div id="green">
            <span>
              <p id="dashbox"> </p>
              <p style={{ paddingLeft: "9%", fontSize: "16px", paddingTop: "2%" }}>Total Items<br /><br /></p>
            </span>
            <p style={{ fontSize: "14px", paddingLeft: "7%" }}>Total Items in Stock</p>
            <p style={{ fontSize: "18px", paddingLeft: "7%" }}><br />120</p>
          </div>

          <div id="yellow">
            <span>
              <p id="dashbox"> </p>
              <p style={{ paddingLeft: "9%", fontSize: "16px", paddingTop: "2%" }}>Low Stocks<br /><br /></p>
            </span>
            <p style={{ fontSize: "14px", paddingLeft: "7%" }}>No.of items running slow</p>
            <p style={{ fontSize: "18px", paddingLeft: "7%" }}><br />20</p>
          </div>

          <div id="red">
            <span>
              <p id="dashbox"> </p>
              <p style={{ paddingLeft: "9%", fontSize: "16px", paddingTop: "2%" }}>Out of Stock<br /><br /></p>
            </span>
            <p style={{ fontSize: "14px", paddingLeft: "7%" }}>count of items currently out of stock</p>
            <p style={{ fontSize: "18px", paddingLeft: "7%" }}>5</p>
          </div>

          <div id="box">
            <p style={{ fontSize: "14px" }}>Recent Activity</p>
            <p id="box1" style={{ fontSize: "12px" }}>paneer and cashews were added to Pantry<br />21-09-2025  2:30 pm</p><br />
            <p id="box1" style={{ fontSize: "12px" }}>Rice Used from Pantry<br />20-09-2025  8:00 am</p>
          </div>
        </div>

        <div id="buttons">
          <div id="left">
            <span style={{ fontSize: "18px", color: "#212121" }}>
              Inventory&nbsp;List</span>
              <input type="search" id="input" placeholder="Find Item by Name,Category..." />
              <button type="button" id="label">Filter by</button>
          </div>
          <div id="right">
            <button type="button" className="buttonn">Stock Update</button>
            <button type="button" className="buttonn">Set Alerts</button>
          </div>
        </div>
        <div style={{ paddingLeft: "97px"}}>
         <div id="table-container"> <table id="table">
            <thead>
            <tr>
              <th>Item Name</th>
              <th>Category</th>
              <th>Quality Available</th>
              <th>Storage Location</th>
              <th>Item Status</th>
              <th>Action</th>
            </tr></thead>
            <tr id="rowo">
              <td>Rice</td>
              <td>Grains</td>
              <td>20 Bags</td>
              <td>Pantry</td>
              <td id="good">✔Good</td>
              <td>🖊 ...</td>
            </tr>
            <tr id="rowe">
              <td>Onions</td>
              <td>Vegetables</td>
              <td>60 kgs</td>
              <td>Pantry</td>
              <td id="good">✔Good</td>
              <td>🖊 ...</td>
            </tr>
            <tr id="rowo">
              <td>Tomatoes</td>
              <td>Vegetables</td>
              <td>40 kgs</td>
              <td>Refrigerator</td>
              <td id="good">✔Good</td>
              <td>🖊 ...</td>
            </tr>
            <tr id="rowe">
              <td>Cashews</td>
              <td>Nuts</td>
              <td>2 kgs</td>
              <td>Pantry</td>
              <td id="low">⚠Low</td>
              <td>🖊 ...</td>
            </tr>
            <tr id="rowo">
              <td>Peanuts</td>
              <td>Legumes</td>
              <td>15 kgs</td>
              <td>Pantry</td>
              <td id="low">⚠Low</td>
              <td>🖊 ...</td>
            </tr>
            <tr id="rowe">
              <td>Paneer</td>
              <td>Milk Products</td>
              <td>3 kgs</td>
              <td>Refrigerator</td>
              <td id="verylow">⛔Very Low</td>
              <td>🖊 ...</td>
            </tr>
            <tr id="rowo">
              <td>Chicken</td>
              <td>Meat</td>
              <td>20 kgs</td>
              <td>Freezer1</td>
              <td id="good">✔Good</td>
              <td>🖊 ...</td>
            </tr>
            <tr id="rowe">
              <td>Gram dal</td>
              <td>Pulses</td>
              <td>2 Bags</td>
              <td>Pantry</td>
              <td id="verylow">⛔Very Low</td>
              <td>🖊 ...</td>
            </tr>
          </table></div>
        </div>
      </div>
  );
}