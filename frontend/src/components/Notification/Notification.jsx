import React, { useState, useEffect } from "react";
import "./Notification.css"; // Import styles

const Notification = () => {
  // Sample OD data
  const totalODs = 10;
  const completedODs = 5;
  const remainingODs = totalODs - completedODs;

  // Sample notification (only one notification displayed)
  const [notification, setNotification] = useState({
    id: 1,
    message: "Your OD request for 5th April is Pending.",
    status: "Pending"
  });

  // Determine progress bar value based on status
  let progressValue = 0;
  let progressColor = "";
  
  if (notification.status === "Approved") {
    progressValue = 100;
    progressColor = "approved";
  } else if (notification.status === "Pending") {
    progressValue = 50;
    progressColor = "pending";
  } else if (notification.status === "Rejected") {
    progressValue = 100;
    progressColor = "rejected";
  }

  return (
    <div className="notification-container">
      <h2>Notifications</h2>

      {/* OD Summary */}
      <div className="od-summary">
        <div className="od-box total">
          <p>Total ODs</p>
          <h3>{totalODs}</h3>
        </div>
        <div className="od-box completed">
          <p>Completed ODs</p>
          <h3>{completedODs}</h3>
        </div>
        <div className="od-box remaining">
          <p>Remaining ODs</p>
          <h3>{remainingODs}</h3>
        </div>
      </div>

      {/* Notification */}
      <div className="notification-item">
        <p className="notification-message">{notification.message}</p>

        {/* Status Progress Bar */}
        <div className="progress-bar-container">
          <div className={`progress-bar ${progressColor}`} style={{ width: `${progressValue}%` }}>
            {notification.status}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notification;
