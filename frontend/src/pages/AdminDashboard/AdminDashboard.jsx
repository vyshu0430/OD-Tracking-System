import React, { useEffect, useState } from "react";
import './AdminDashboard.css';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const AdminDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [odsPerEvent, setOdsPerEvent] = useState([]);
  const [odsPerSemester, setOdsPerSemester] = useState([]);

  const fetchODData = async () => {
    const response = await fetch('http://localhost:5000/api/admin/requests');
    const data = await response.json();
    setRequests(data);

    // Chart Data
    const eventCounts = {};
    const semesterCounts = {};

    data.forEach(req => {
      eventCounts[req.event] = (eventCounts[req.event] || 0) + 1;
      semesterCounts[req.semester] = (semesterCounts[req.semester] || 0) + 1;
    });

    setOdsPerEvent(Object.entries(eventCounts).map(([event, count]) => ({ name: event, value: count })));
    setOdsPerSemester(Object.entries(semesterCounts).map(([sem, count]) => ({ name: `Sem ${sem}`, value: count })));
  };

  useEffect(() => {
    fetchODData();
  }, []);

  const handleApproval = async (id, status) => {
    await fetch(`http://localhost:5000/api/admin/requests/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    fetchODData(); // Refresh data
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>
      <div className="request-table">
        <h3>Pending OD Requests</h3>
        <table>
          <thead>
            <tr>
              <th>Reg No</th><th>Name</th><th>Event</th><th>Reason</th><th>Certificate</th><th>Status</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map(req => (
              <tr key={req._id}>
                <td>{req.regNo}</td>
                <td>{req.name}</td>
                <td>{req.event}</td>
                <td>{req.reason}</td>
                <td><a href={req.fileURL} target="_blank" rel="noreferrer">View</a></td>
                <td>{req.status}</td>
                <td>
                  {req.status === 'Pending' && (
                    <>
                      <button onClick={() => handleApproval(req._id, 'Approved')}>Approve</button>
                      <button onClick={() => handleApproval(req._id, 'Rejected')}>Reject</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts */}
      <div className="charts">
        <div className="chart-box">
          <h3>ODs per Event</h3>
          <PieChart width={400} height={300}>
            <Pie data={odsPerEvent} dataKey="value" nameKey="name" outerRadius={100} fill="#8884d8" label>
              {odsPerEvent.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip /><Legend />
          </PieChart>
        </div>

        <div className="chart-box">
          <h3>Semester-wise ODs (CSE)</h3>
          <PieChart width={400} height={300}>
            <Pie data={odsPerSemester} dataKey="value" nameKey="name" outerRadius={100} fill="#82ca9d" label>
              {odsPerSemester.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip /><Legend />
          </PieChart>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
