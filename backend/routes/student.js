import express from "express";
import db from "../db.js";

const router = express.Router();

router.get("/resources", (req, res) => {
    db.query("SELECT * FROM resources", (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

export default router;
