// Lav enviromental variables //
// npm install mysql2 //
import mysql from "mysql2";

const mysqlConnection = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});



































mysqlConnection.query("SELECT * FROM bollemedost", (error, results) => {
    if (error) {
        console.error("MySQL error:", error);
        return;
    }

    console.log(results.length);
});

app.get("/", (req, res) => {
    mysqlConnection.query("SELECT Navn FROM bollemedost WHERE `By` = ? AND Navn = RAND() LIMIT 10",
    (error, results) => {

    })
})
