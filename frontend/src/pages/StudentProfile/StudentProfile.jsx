import React, { useEffect, useState } from "react";
import './StudentProfile.css';

const StudentProfile = () => {
  const [profile, setProfile] = useState({});
  const [requests, setRequests] = useState([]);

  const regNo = localStorage.getItem("regNo"); // Assuming stored on login

  useEffect(() => {
    const fetchData = async () => {
      const profileRes = await fetch(`http://localhost:5000/api/student/${regNo}`);
      const reqRes = await fetch(`http://localhost:5000/api/student/requests/${regNo}`);

      const profileData = await profileRes.json();
      const requestData = await reqRes.json();

      setProfile(profileData);
      setRequests(requestData);
    };
    fetchData();
  }, [regNo]);

  return (
    <div className="student-profile">
      <h2>Welcome, {profile.name}</h2>
      <div className="info-box">
        <p><strong>Name:</strong> {profile.Name}</p>
        <p><strong>Reg No:</strong> {profile.regNo}</p>
        <p><strong>Category:</strong> {profile.category}</p>
        <p><strong>Year:</strong> {profile.year}</p>
        <p><strong>Section:</strong> {profile.section}</p>
      </div>

      <h3>OD Requests</h3>
      <table>
        <thead>
          <tr>
            <th>Event</th><th>Reason</th><th>Status</th><th>Certificate</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((req, index) => (
            <tr key={index}>
              <td>{req.event}</td>
              <td>{req.reason}</td>
              <td>{req.status}</td>
              <td><a href={req.fileURL} target="_blank" rel="noreferrer">View</a></td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Certificates</h3>
      <div className="certificate-grid">
        {requests.map((req, index) => (
          <div className="cert-card" key={index}>
            <embed src={req.fileURL} type="application/pdf" width="100%" height="200px" />
            <p>{req.event}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentProfile;
