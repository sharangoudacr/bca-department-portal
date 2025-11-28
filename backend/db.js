import mysql from "mysql2";

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Sharan@2005",
    database: "bca_department"
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected");
});

export default db;
