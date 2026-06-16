import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home";
import Category from "./pages/Category/Category";
import Request from "./pages/Request/Request";
import ContactUs from "./pages/ContactUs/ContactUs";
import Notification from "./components/Notification/Notification";
import Signup from "./pages/Signup/Signup";
import Login from "./pages/Login/Login";
import EventsPage from "./components/EventsPage/EventsPage"; 
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import StudentProfile from "./pages/StudentProfile/StudentProfile";


const App = () => {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category" element={<Category />} />
        <Route path="/request" element={<Request />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/notification" element={<Notification />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/profile" element={<StudentProfile />} />
      </Routes>
    </div>
  );
};

export default App;
