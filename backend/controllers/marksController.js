import db from "../db.js";

// -------------------------
// Faculty Upload Marks
// -------------------------
export const uploadMarks = (req, res) => {
  const { usn, subject, internal1, internal2, finalMarks } = req.body;

  const sql = `
    INSERT INTO marks (usn, subject, internal1, internal2, finalMarks)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [usn, subject, internal1, internal2, finalMarks],
    (err, result) => {
      if (err) {
        console.error("Error inserting marks:", err);
        return res.status(500).json({ message: "Error uploading marks" });
      }
      res.status(200).json({ message: "Marks uploaded successfully" });
    }
  );
};

// -------------------------
// Student View Marks
// -------------------------
export const getMarks = (req, res) => {
  const { usn } = req.params;

  const sql = `
    SELECT subject, internal1, internal2, finalMarks, createdAt
    FROM marks
    WHERE usn = ?
  `;

  db.query(sql, [usn], (err, results) => {
    if (err) {
      console.error("Error fetching marks:", err);
      return res.status(500).json({ message: "Error fetching marks" });
    }
    res.status(200).json(results);
  });
};
