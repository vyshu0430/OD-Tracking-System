import React, { useState } from "react";
import { FaUser, FaLock, FaThList } from "react-icons/fa";
import studentLogin from "../../assets/student-login.png";
import adminLogin from "../../assets/admin-login.png";
import axios from "axios";
import bcrypt from "bcryptjs"; // or 'bcrypt' depending on what you installed


function Login({ setUser }) {
  const [regNumber, setRegNumber] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');

  const handleLogin = async () => {
    try {
      let endpoint = "";
  
      if (role === "student") {
        endpoint = "http://localhost:5000/api/login";
      } else if (role === "admin") {
        endpoint = "http://localhost:5000/api/admin/login";
      }
  
      const response = await axios.post(endpoint, {
        regNumber,
        password,
        role
      });
  
      if (response.data.success) {
        setUser({ regNumber, role });
        alert("Login successful");
      } else {
        alert(response.data.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Please try again.");
    }
  };
  

  return (
    <div className="flex w-[850px] max-w-[95%] mx-auto my-10 rounded-2xl shadow-2xl overflow-hidden bg-white">
      <div
        className="flex-1 min-h-[400px] bg-gray-100"
        style={{
          backgroundImage: `url(${role === 'admin' ? adminLogin : studentLogin})`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      ></div>

      <div className="flex-1 px-8 py-12 flex flex-col justify-center">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">Login</h2>

        <div className="relative mb-5">
          <input
            type="text"
            placeholder="ID"
            value={regNumber}
            onChange={(e) => setRegNumber(e.target.value)}
            className="w-full p-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <FaUser className="absolute right-3 top-3.5 text-gray-500" />
        </div>

        <div className="relative mb-5">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <FaLock className="absolute right-3 top-3.5 text-gray-500" />
        </div>

        <div className="relative mb-6">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
          <FaThList className="absolute right-3 top-3.5 text-gray-500" />
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
