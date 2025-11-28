import React, { useEffect, useState } from "react";
// 💡 Import the configured Axios instance
import { configuredAxios } from "../utils/AuthContext"; 
 // Assuming you have a CSS file for tables

const ViewMarks = () => {
  const [marks, setMarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const usn = localStorage.getItem("usn");
    if (!usn) {
        setError("USN not found. Please log in.");
        setLoading(false);
        return;
    }

    // 💡 CRITICAL FIX: Use configuredAxios and correct path parameter URL
    configuredAxios
      .get(`/marks/view/${usn}`) 
      .then(res => {
        setMarks(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching marks:", err);
        setError("Failed to fetch marks. Access denied or server error.");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="page-container"><p>Loading marks...</p></div>;
  if (error) return <div className="page-container"><p style={{color: 'red'}}>{error}</p></div>;

  return (
    <div className="page-container">
      <h2>Your Marks</h2>
      {marks.length === 0 ? (
        <p>No marks uploaded yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Internal 1</th>
              <th>Internal 2</th>
              <th>Final Marks</th>
            </tr>
          </thead>
          <tbody>
            {marks.map((m, index) => (
              // Note: Changed key from m.id to index since m.id doesn't exist in marksController schema
              <tr key={index}> 
                <td>{m.subject}</td>
                <td>{m.internal1}</td>
                <td>{m.internal2}</td>
                <td>{m.finalMarks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ViewMarks;