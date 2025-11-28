import React, { useEffect, useState } from "react";
// 💡 Import the configured Axios instance
import { configuredAxios } from "../utils/AuthContext"; 

const Timetable = () => {
  const [timetable, setTimetable] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const semester = localStorage.getItem("semester");
    if (!semester) {
        setError("Semester data missing. Please ensure your session is valid.");
        setLoading(false);
        return;
    }

    // 💡 Use configuredAxios for an authenticated request
    configuredAxios
      .get(`/timetable/view?semester=${semester}`)
      .then(res => {
        // Assuming the backend returns an array where the first element is the latest timetable
        setTimetable(res.data[0]); 
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching timetable:", err);
        setError("Failed to fetch timetable. Access denied or server error.");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="page-container"><p>Loading timetable...</p></div>;
  if (error) return <div className="page-container"><p style={{color: 'red'}}>{error}</p></div>;

  return (
    <div className="page-container">
      <h2>Timetable (Semester {localStorage.getItem("semester")})</h2>
      {!timetable ? (
        <p>No timetable uploaded yet for this semester.</p>
      ) : (
        <a href={timetable.fileUrl} target="_blank" rel="noreferrer">
          Open Timetable (Uploaded: {new Date(timetable.createdAt).toLocaleDateString()})
        </a>
      )}
    </div>
  );
};

export default Timetable;