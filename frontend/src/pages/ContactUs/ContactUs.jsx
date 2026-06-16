import React, { useState } from "react";
import "./ContactUs.css"; // Import CSS file

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Query Submitted:", formData);
    // You can send this data to your backend using fetch or axios
    setFormData({ name: "", email: "", message: "" }); // Clear form after submission
  };

  return (
    <div className="contact-section">
      <div className="contact-content">
        <h2>Contact Us</h2>
        <p>
          Vignan's Foundation for Science, Technology and Research (Deemed to be University),
          Vadlamudi, Guntur-522213
        </p>
        <p>Email: <a href="mailto:info@vignan.ac.in">info@vignan.ac.in</a></p>
        <p>Phone: 0863-2344700 / 701</p>
        <div className="social-icons">
          <a href="#"><i className="fab fa-linkedin"></i></a>
          <a href="#"><i className="fab fa-facebook"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-youtube"></i></a>
        </div>
      </div>

      {/* Query Form Section */}
      <div className="query-box">
        <h3>Send a Query</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>

      <div className="contact-links">
        <div className="category">
          <h3>Admission</h3>
          <ul>
            <li><a href="#">Apply Online</a></li>
            <li><a href="#">International Students</a></li>
            <li><a href="#">Refund Policy</a></li>
          </ul>
        </div>

        <div className="category">
          <h3>Student</h3>
          <ul>
            <li><a href="#">Pay Tuition Fee</a></li>
            <li><a href="#">Examinations</a></li>
            <li><a href="#">Internship Portal</a></li>
            <li><a href="#">Slam Book</a></li>
          </ul>
        </div>

        <div className="category">
          <h3>Accreditation</h3>
          <ul>
            <li><a href="#">IQAC</a></li>
            <li><a href="#">NAAC</a></li>
            <li><a href="#">NBA</a></li>
            <li><a href="#">DSIR Certified</a></li>
          </ul>
        </div>

        <div className="category">
          <h3>Others</h3>
          <ul>
            <li><a href="#">Blogs</a></li>
            <li><a href="#">RTI</a></li>
            <li><a href="#">Essential Contacts</a></li>
            <li><a href="#">Vignan TBI</a></li>
          </ul>
        </div>
      </div>

      <footer>
        <p>Copyrights © 2025 VFSTR. All rights reserved. <a href="#">Privacy Policy</a></p>
      </footer>
    </div>
  );
};

export default ContactUs;
