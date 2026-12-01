// Lav enviromental variables //
// npm install mysql2 //
import mysql from "mysql2";
import express from "express";

const app = express();

const mysqlConnection = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});
// top 5 places
app.get("/top5", (req, res)=>{
    mysqlConnection.query("SELECT navn FROM bollemedost ORDER BY BMO_Score DESC LIMIT 5", (error, results)=> {
        console.log(results)
        res.json(results);
    })
})

//Filter
app.get('/bmo/filters', (req, res) => {
    const type = req.query.primary_type || '%'
    const minAttack = req.query.minAttack || 0
    const pokemonName = (req.query.name || '') + '%'
    const minHp = req.query.hp || 0
    const orderByAttack = req.query.sorter_attack || 'ASC'
    let sorting = 'ASC'
    if(orderByAttack === 'DESC') {
        sorting = 'DESC'
    }
    connection.query('SELECT * FROM bollemedost WHERE primary_type LIKE ? AND attack >= ? AND name LIKE ? AND hp >= ? ORDER BY attack ' + sorting,
        [type, minAttack, pokemonName, minHp], (error, results) => {
        res.send(results)

    })
})





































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

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});