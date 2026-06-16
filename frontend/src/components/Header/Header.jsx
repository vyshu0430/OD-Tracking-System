import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const events = [
  {
    image: "/VCODE.jpg",
    title: "VCODE Hackathon",
    description: "A 24-hour coding event with exciting challenges.",
    rating: 5
  },
  {
    image: "/mohostav.jpg",
    title: "Mahotsav",
    description: "An annual cultural fest with vibrant performances.",
    rating: 4
  },
  {
    image: "/NSS-EVENT.jpg",
    title: "NSS Social Drive",
    description: "A social awareness program to promote sustainability.",
    rating: 5
  },
  {
    image: "/SPORTS-EVENT.jpg",
    title: "Sports Workshop",
    description: "An interactive workshop for sports enthusiasts.",
    rating: 4
  },
  {
    image: "/SPORTS-2.jpg",
    title: "Athletics Meet",
    description: "A championship event for all college sports teams.",
    rating: 5
  }
];

const Header = () => {
  const navigate = useNavigate();

  const handleViewEvents = () => {
    navigate("/events");
  };

  return (
    <div className='header-container'>
      {/* Main Header Section */}
      <div className='header'>
        <div className="header-contents">
          <h2>Student OD's Tracking</h2>
          <p>Punctuality and regular attendance are essential qualities that contribute to a disciplined and successful academic journey.</p>
          <button onClick={handleViewEvents}>View Events</button>
        </div>
      </div>

      {/* Events Grid Section */}
      <div className="event-grid">
        {events.map((event, index) => (
          <div className="event-card" key={index}>
            <img src={event.image} alt={event.title} className="event-image" />
            <h3>{event.title}</h3>
            <p className="event-description">{event.description}</p>
            <div className="star-rating">{"⭐".repeat(event.rating)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Header;








// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Header.css';

// const Header = () => {
//   const navigate = useNavigate();

//   const handleViewEvents = () => {
//     navigate("/events");
//   };

//   return (
//     <div className='header-container'>
//       {/* Main Header Section */}
//       <div className='header'>
//         <div className="header-contents">
//           <h2>Student OD's Tracking</h2>
//           <p>Punctuality and regular attendance are essential qualities that contribute to a disciplined and successful academic journey.</p>
//           <button onClick={handleViewEvents}>View Events</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Header;
