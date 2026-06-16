// src/components/GoogleForm.js
import React, { useState } from "react";
import "../styles/GoogleForm.css";  // Import the CSS file

const categoryForms = {
  VSC: "https://forms.gle/EFs4SFLrKQFy4k7E9",
  SAC: "https://forms.gle/7FiYpno9J33ofXqP6",
  NSS: "https://forms.gle/MpSpxda53jPf1SQw7",
  NCC: "https://forms.gle/GV1n4PSCepuziyMq8",
  UEAC: "https://forms.gle/Mj6xivDBRFhEsCvX7",
  ALUMNI: "https://forms.gle/KTr7HJ81DmQLFK3H9",
  OTHERS: "https://forms.gle/61Li2ueBL17YnCBC8"
};

const GoogleForm = () => {
  const [selectedCategory, setSelectedCategory] = useState("");

  return (
    <div className="google-form-container">
      <h2>Student Registration Form</h2>
      <select onChange={(e) => setSelectedCategory(e.target.value)}>
        <option value="">Select a Category</option>
        {Object.keys(categoryForms).map((category) => (
          <option key={category} value={category}>{category}</option>
        ))}
      </select>

      {selectedCategory && (
        <div className="iframe-container">
          <iframe
            src={categoryForms[selectedCategory]}
            frameBorder="0"
          ></iframe>
        </div>
      )}
    </div>
  );
};

export default GoogleForm;
