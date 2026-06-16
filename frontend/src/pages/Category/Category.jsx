import React, { useState, useEffect } from "react";

const categories = [
  { name: "VSC", logo: "/logos/VSC.png" },
  { name: "SAC", logo: "/logos/SAC.png" },
  { name: "NSS", logo: "/logos/NSS.jpg" },
  { name: "NCC", logo: "/logos/NCC.png" },
  { name: "E-CELL", logo: "/logos/E-CELL.png" },
  { name: "ALUMNI", logo: "/logos/ALUMNI.png" },
  { name: "ARC", logo: "/logos/ARC.png" },
];

const RegistrationForm = ({ selectedCategory, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    registrationNumber: "",
    department: "",
    yearOfStudy: "",
    section: "",
    email: "",
    phoneNumber: "",
    category: selectedCategory
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
  
      const result = await response.json();
  
      if (response.ok) {
        alert("Registration successful!");
        onClose();
      } else {
        alert("Registration failed: " + result.error);
      }
    } catch (error) {
      alert("An error occurred: " + error.message);
    }
  };
  

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-xl mx-4 animate-fade-in-up">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-blue-600">
            Register for {selectedCategory}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="input-style"
              required
            />
            <input
              type="text"
              name="registrationNumber"
              placeholder="Registration Number"
              value={formData.registrationNumber}
              onChange={handleChange}
              className="input-style"
              required
            />
            <input
              type="text"
              name="department"
              placeholder="Department"
              value={formData.department}
              onChange={handleChange}
              className="input-style"
              required
            />
            <select
              name="yearOfStudy"
              value={formData.yearOfStudy}
              onChange={handleChange}
              className="input-style"
              required
            >
              <option value="">Select Year</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
            <input
              type="text"
              name="section"
              placeholder="Section"
              value={formData.section}
              onChange={handleChange}
              className="input-style"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="input-style"
              required
            />
            <input
              type="tel"
              name="phoneNumber"
              placeholder="Phone Number"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="input-style"
              required
            />
            <input
              type="text"
              name="category"
              value={formData.category}
              readOnly
              className="input-style bg-gray-100"
            />
          </div>

          <div className="flex justify-end mt-6 space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 rounded-md border border-gray-300 text-gray-700 bg-white hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Categories = () => {
  const [registrationData, setRegistrationData] = useState({});
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    // Simulating an API call
    setTimeout(() => {
      setRegistrationData({
        VSC: 90,
        SAC: 75,
        NSS: 50,
        NCC: 80,
        "E-CELL": 40,
        ALUMNI: 60,
        ARC: 30,
      });
    }, 1000);
  }, []);

  const getStarRating = (percentage) => {
    const stars = Math.round((percentage / 100) * 5);
    return "★".repeat(stars) + "☆".repeat(5 - stars);
  };

  return (
    <div className="py-14 px-6 md:px-16 lg:px-32 bg-gradient-to-b from-blue-50 via-white to-gray-100 min-h-screen">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 uppercase tracking-wider hover:text-blue-600 transition-colors">
        Categories
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {categories.map((category, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-200 hover:border-blue-400 transition-transform duration-300 transform hover:-translate-y-2 cursor-pointer"
            onClick={() => setSelectedCategory(category.name)}
          >
            <div className="flex flex-col items-center p-6 text-gray-800 hover:text-blue-600">
              <img
                src={category.logo}
                alt={category.name}
                className="w-28 h-28 object-contain rounded-full border-4 border-gray-100 p-1 mb-4 transition-transform duration-300 hover:scale-110"
              />
              <h3 className="text-xl font-semibold mb-1">{category.name}</h3>
              <p className="text-yellow-500 text-lg font-medium">
                {registrationData[category.name] !== undefined
                  ? getStarRating(registrationData[category.name])
                  : "Loading..."}
              </p>
            </div>
          </div>
        ))}
      </div>

      {selectedCategory && (
        <RegistrationForm
          selectedCategory={selectedCategory}
          onClose={() => setSelectedCategory(null)}
        />
      )}
    </div>
  );
};

export default Categories;
