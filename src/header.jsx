import React from "react";
import './header.css';
function Header()
{
    return(
        <div className="header-container">
            <div className="header-sub1">
                <div className="header-sub1-logo"></div>
                <div>
                    <h4>OrderIn</h4>
                    <h4>By PurnVasu Tech Solutions</h4>
                </div>
            </div>
            <div className="header-sub2" style={{border:"1px solid black;"}}>
                {/* <div className="header-mid1-logo"> */}
                    <img src="/header-middle1-logo.png" alt="logo" />
                {/* </div> */}
                {/* <div className="restaurant-name"><h2>XZ Restaurant</h2></div> */}
             </div>
             <div className="header-sub3">
                <div className="header-icon divs">
                     <img src="/Notification.png" alt="logo" />
                </div>
                <div className="header-icon">
                     <img src="/Export.png" alt="logo" />
                </div>
             </div>


        </div>
    );
};
    export default Header;
