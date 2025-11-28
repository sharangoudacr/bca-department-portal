import express from "express";
import db from "../db.js";
import bcrypt from "bcrypt";

const router = express.Router();

router.post("/login", (req, res) => {
    const { usn, password } = req.body;

    db.query("SELECT * FROM students WHERE usn = ?", [usn], (err, result) => {
        if (err) throw err;

        if (result.length === 0)
            return res.json({ status: "fail", message: "USN not found" });

        bcrypt.compare(password, result[0].password, (err, match) => {
            if (match) {
                res.json({ status: "success", data: result[0] });
            } else {
                res.json({ status: "fail", message: "Wrong password" });
            }
        });
    });
});

export default router;
