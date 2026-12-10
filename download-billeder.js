import mysql from "mysql2";
import fs from "node:fs";

const mysqlConnection = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

mysqlConnection.query("SELECT Navn, bageri_id, InstagramImageURL FROM bollemedost", async (error, results) => {
        if (error) {
            console.log(error)
            mysqlConnection.end()
            return
        }
    for (let i = 0; i < results.length; i++) {
        const svar = await fetch(results[i].InstagramImageURL)
        if (svar.ok) {
            console.log(results[i].Navn + ": billedlink virker")
        }
        else {
            console.log(results[i].Navn)
            console.log(svar.status)
            console.log(await svar.text())
        }
    }
        mysqlConnection.end()
    }
)