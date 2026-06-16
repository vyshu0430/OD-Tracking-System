import React from "react";
import "./EventsPage.css";

const events = [
  { name: "VCODE", image: "/VCODE.jpg" },
  { name: "MAHOTSAV", image: "/mohostav.jpg" },
  { name: "NSS", image: "/NSS-EVENT.jpg" },
  { name: "SPORTS WORKSHOP", image: "/SPORTS-EVENT.jpg" },
  { name: "SPORTS-2", image: "/SPORTS-2.jpg" },
];

const EventsPage = () => {
  return (
    <div className="events-container">
      <h2 className="title">Upcoming Events</h2>
      <div className="grid">
        {events.map((event, index) => (
          <div key={index} className="card">
            <img src={event.image} alt={event.name} className="event-image" />
            <h3>{event.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsPage;
