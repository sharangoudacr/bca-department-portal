import db from "../db.js";

// -----------------------------
// FACULTY: Upload Study Material
// -----------------------------
export const uploadMaterial = (req, res) => {
  const { title, fileUrl } = req.body;

  const sql = `
      INSERT INTO materials (title, fileUrl)
      VALUES (?, ?)
  `;

  db.query(sql, [title, fileUrl], (err, result) => {
    if (err) {
      console.error("Error uploading material:", err);
      return res.status(500).json({ message: "Error uploading material" });
    }
    res.status(200).json({ message: "Material uploaded successfully" });
  });
};

// -----------------------------
// STUDENTS: View Study Materials
// -----------------------------
export const getMaterials = (req, res) => {
  const sql = `
      SELECT id, title, fileUrl, createdAt
      FROM materials
      ORDER BY createdAt DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching materials:", err);
      return res.status(500).json({ message: "Error fetching materials" });
    }
    res.status(200).json(results);
  });
};
