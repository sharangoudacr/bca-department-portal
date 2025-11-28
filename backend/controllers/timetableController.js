import db from "../db.js";

// -----------------------------
// FACULTY: Upload Timetable
// -----------------------------
export const uploadTimetable = (req, res) => {
  const { semester, fileUrl } = req.body;

  const sql = `
      INSERT INTO timetable (semester, fileUrl)
      VALUES (?, ?)
  `;

  db.query(sql, [semester, fileUrl], (err, result) => {
    if (err) {
      console.error("Error uploading timetable:", err);
      return res.status(500).json({ message: "Error uploading timetable" });
    }
    res.status(200).json({ message: "Timetable uploaded successfully" });
  });
};

// -----------------------------
// STUDENTS: Get Timetable
// -----------------------------
export const getTimetable = (req, res) => {
  const { semester } = req.query;

  const sql = `
      SELECT id, semester, fileUrl, createdAt
      FROM timetable
      WHERE semester = ?
      ORDER BY createdAt DESC
  `;

  db.query(sql, [semester], (err, results) => {
    if (err) {
      console.error("Error fetching timetable:", err);
      return res.status(500).json({ message: "Error fetching timetable" });
    }
    res.status(200).json(results);
  });
};
