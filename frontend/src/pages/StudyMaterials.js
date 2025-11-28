import React, { useEffect, useState } from "react";
// 💡 Import the configured Axios instance
import { configuredAxios } from "../utils/AuthContext"; 

const StudyMaterials = () => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 💡 Use configuredAxios for an authenticated request
    configuredAxios.get("/materials/view")
      .then(res => {
        setMaterials(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching materials:", err);
        setError("Failed to fetch materials. Access denied or server error.");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="page-container"><p>Loading materials...</p></div>;
  if (error) return <div className="page-container"><p style={{color: 'red'}}>{error}</p></div>;


  return (
    <div className="page-container">
      <h2>Study Materials</h2>
      {materials.length === 0 ? (
        <p>No materials available.</p>
      ) : (
        <ul>
          {materials.map(m => (
            <li key={m.id}>
              <a href={m.fileUrl} target="_blank" rel="noreferrer">
                {m.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudyMaterials;