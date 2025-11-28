import express from "express";
import db from "../db.js";

const router = express.Router();

router.post("/upload-resource", (req, res) => {
    const { title, link } = req.body;

    db.query("INSERT INTO resources (title, link) VALUES (?, ?)", [title, link], (err) => {
        if (err) throw err;
        res.json({ status: "success" });
    });
});

export default router;
