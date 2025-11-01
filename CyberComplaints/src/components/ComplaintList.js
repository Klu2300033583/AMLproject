import React, { useState } from "react";

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([
    { id: 1, title: "Fraud Call", status: "Pending" },
    { id: 2, title: "Fake Instagram Profile", status: "Resolved" },
  ]);

  const toggleStatus = (id) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "Pending" ? "Resolved" : "Pending" }
          : c
      )
    );
  };

  return (
    <div>
      <h2>My Complaints</h2>
      <table>
        <thead>
          <tr>
            <th>Complaint ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.title}</td>
              <td>{c.status}</td>
              <td>
                <button onClick={() => toggleStatus(c.id)}>
                  Toggle Status
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ComplaintList;
