import React, { useState } from "react";
import axios from 'axios';

const events = [
  "VCODE Hackathon",
  "Mahotsav",
  "NSS Social Drive",
  "Sports Workshop",
  "Athletics Meet",
  "Cultural Fest",
  "Tech Talk",
  "E-Cell Event"
];

const Request = () => {
  const [formData, setFormData] = useState({
    regNo: "",
    name: "",
    category: "",
    year: "",
    section: "",
    reason: "",
    file: null,
  });

  const [categories, setCategories] = useState([]); // store all categories
  const [status, setStatus] = useState("Pending");

  const fetchStudentDetails = async (regNo) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/register/${regNo}`);
      const student = response.data;

      // make sure category is an array
      let categoryList = [];
      if (Array.isArray(student.category)) {
        categoryList = student.category;
      } else if (typeof student.category === "string") {
        categoryList = student.category.includes(",")
          ? student.category.split(",").map(c => c.trim())
          : [student.category];
      }

      setCategories(categoryList);

      setFormData((prevData) => ({
        ...prevData,
        name: student.fullName,
        category: categoryList.length === 1 ? categoryList[0] : "",
        year: student.yearOfStudy,
        section: student.section,
      }));
    } catch (error) {
      alert("Student not found!");
      console.error("Error fetching student:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));

    if (name === "regNo" && value.length === 10) {
      fetchStudentDetails(value);
    }
  };

  const handleFileChange = (e) => {
    setFormData((prevData) => ({ ...prevData, file: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    for (let key in formData) {
      formDataToSend.append(key, formData[key]);
    }

    try {
      const res = await axios.post("http://localhost:5000/api/odrequests/submit", formDataToSend);
      alert(res.data.message);
      setStatus("Pending");

      setFormData({
        regNo: "",
        name: "",
        category: "",
        year: "",
        section: "",
        reason: "",
        file: null,
      });
      document.getElementById("fileInput").value = "";

    } catch (error) {
      alert("Failed to submit request. Try again.");
      console.error(error);
      setFormData({
        regNo: "",
        name: "",
        category: "",
        year: "",
        section: "",
        reason: "",
        file: null,
      });
      document.getElementById("fileInput").value = "";
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-16 p-10 bg-blue-50 rounded-xl shadow-lg">
      <h2 className="text-center text-2xl font-bold text-gray-800 uppercase mb-6">OD Request Form</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <input
          type="text"
          name="regNo"
          placeholder="Register Number"
          value={formData.regNo}
          onChange={handleChange}
          required
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          readOnly
          className="p-3 border rounded-lg bg-gray-100"
        />

        {/* Category dropdown */}
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          className="p-3 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Select Category</option>
          {categories.map((cat, index) => (
            <option key={index} value={cat}>{cat}</option>
          ))}
        </select>

        <input
          type="text"
          name="year"
          placeholder="Year"
          value={formData.year}
          readOnly
          className="p-3 border rounded-lg bg-gray-100"
        />
        <input
          type="text"
          name="section"
          placeholder="Section"
          value={formData.section}
          readOnly
          className="p-3 border rounded-lg bg-gray-100"
        />

        <select
          name="reason"
          value={formData.reason}
          onChange={handleChange}
          required
          className="p-3 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Select Event</option>
          {events.map((event, index) => (
            <option key={index} value={event}>{event}</option>
          ))}
        </select>

        <input
          type="file"
          id="fileInput"
          accept=".pdf,.jpg,.png"
          onChange={handleFileChange}
          required
          className="p-3 border rounded-lg"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition"
        >
          Submit Request
        </button>
      </form>
      <p className="text-center mt-6 font-semibold text-gray-700 text-lg">Request Status: {status}</p>
    </div>
  );
};

export default Request;






// import React, { useState } from "react";
// import axios from "axios";
// import "./Request.css";

// const events = [
//   "VCODE Hackathon", "Mahotsav", "NSS Social Drive", "Sports Workshop", "Athletics Meet",
//   "Cultural Fest", "NCC CHAMP", "Tech Talk", "E-Cell Event", "ARC AWARENESS PROGRAM", "SRUJANAKURA", "Other"
// ];

// const Request = () => {
//   const [formData, setFormData] = useState({
//     regNo: "",
//     name: "",
//     category: "",
//     year: "",
//     section: "",
//     reason: "",
//     file: null,
//   });

//   const [status, setStatus] = useState("Pending");

//   const fetchStudentDetails = async (regNo) => {
//     try {
//       const response = await axios.get(`http://localhost:5000/api/student/${regNo}`);
//       const data = response.data;
//       setFormData((prev) => ({
//         ...prev,
//         name: data.name,
//         category: data.category,
//         year: data.year,
//         section: data.section,
//       }));
//     } catch (error) {
//       alert("Student not found!");
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });

//     if (name === "regNo" && value.length === 10) {
//       fetchStudentDetails(value);
//     }
//   };

//   const handleFileChange = (e) => {
//     setFormData({ ...formData, file: e.target.files[0] });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const submitData = new FormData();
//     Object.entries(formData).forEach(([key, value]) => {
//       submitData.append(key, value);
//     });

//     try {
//       const response = await axios.post("http://localhost:5000/api/request", submitData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       alert(response.data.message || "Request submitted");
//       setStatus("Pending");
//     } catch (error) {
//       alert("Failed to submit request");
//     }
//   };

//   return (
//     <div className="od-request-container">
//       <h2>OD Request Form</h2>
//       <form onSubmit={handleSubmit} className="od-form">
//         <input type="text" name="regNo" placeholder="Register Number" value={formData.regNo} onChange={handleChange} required />
//         <input type="text" name="name" placeholder="Full Name" value={formData.name} readOnly />
//         <input type="text" name="category" placeholder="Category" value={formData.category} readOnly />
//         <input type="text" name="year" placeholder="Year" value={formData.year} readOnly />
//         <input type="text" name="section" placeholder="Section" value={formData.section} readOnly />

//         <select name="reason" value={formData.reason} onChange={handleChange} required>
//           <option value="">Select Event</option>
//           {events.map((event, index) => (
//             <option key={index} value={event}>{event}</option>
//           ))}
//         </select>

//         <input type="file" accept=".pdf,.jpg,.png" onChange={handleFileChange} required />
//         <button type="submit">Submit Request</button>
//       </form>
//       <p className="status">Request Status: {status}</p>
//     </div>
//   );
// };

// export default Request;
