import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import notificationGif from "../../assets/notification.gif";
import vignanLogo from "../../assets/vignan Logo.svg";
import { FiHome, FiList, FiEdit, FiPhone, FiUser } from "react-icons/fi";

const Navbar = () => {
  const [menu, setMenu] = useState("Home");
  const [hasNotification, setHasNotification] = useState(true);
  const navigate = useNavigate();

  const handleNotificationClick = () => {
    setHasNotification(false);
    navigate("/notification");
  };

  return (
    <div className="navbar-container">
      <div className="navbar">
        <img src={vignanLogo} alt="Logo" className="navbar-logo" />

        <ul className="navbar-menu">
          <li className={menu === "Home" ? "active" : ""} onClick={() => setMenu("Home")}>
            <Link to="/">
              <FiHome className="icon" />
              <span>Home</span>
            </Link>
          </li>
          <li className={menu === "Category" ? "active" : ""} onClick={() => setMenu("Category")}>
            <Link to="/category">
              <FiList className="icon" />
              <span>Category</span>
            </Link>
          </li>
          <li className={menu === "Request" ? "active" : ""} onClick={() => setMenu("Request")}>
            <Link to="/request">
              <FiEdit className="icon" />
              <span>Request</span>
            </Link>
          </li>
          <li className={menu === "ContactUs" ? "active" : ""} onClick={() => setMenu("ContactUs")}>
            <Link to="/contactus">
              <FiPhone className="icon" />
              <span>Contact</span>
            </Link>
          </li>
        </ul>

        <div className="navbar-right">
          <div className="navbar-notification" onClick={handleNotificationClick}>
            <img src={notificationGif} alt="Notification" className="notification-icon" />
            {hasNotification && <div className="dot"></div>}
          </div>
          <Link to="/signup">
            <button className="signup-button">Signup</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
