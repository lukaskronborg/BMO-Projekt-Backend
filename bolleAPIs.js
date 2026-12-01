// Lav enviromental variables //
// npm install mysql2 //
import mysql from "mysql2";
import express from "express";

const app = express();
app.use(express.json());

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
    const bmoPrice = req.query.bmo_pris || 0
    const kitPrice = req.query.kit_pris || 0
    const minBmoScore = req.query.bmo_score || 0
    const minKitScore = req.query.kit_score || 0
    const cafeName = (req.query.navn || '') + '%'
    const orderByDistance = req.query.distance || 'ASC'
    let sorting = 'ASC'
    if(orderByAttack === 'DESC') {
        sorting = 'DESC'
    }
    mysqlConnection.query('SELECT * FROM bollemedost WHERE bmo_pris LIKE ? AND attack >= ? AND name LIKE ? AND hp >= ? ORDER BY attack ' + sorting,
        [bmoPrice, kitPrice, minBmoScore, minKitScore], (error, results) => {
        res.send(results)

    })
})
























// SPIN THE WHEEL
app.get("/spinTheWheel", (req, res) => {

    const byNavn = req.query.by;
    mysqlConnection.query("SELECT Navn FROM bollemedost WHERE `By` = ? ORDER BY RAND() LIMIT 10",
    [byNavn],
    (error, results) => {
        res.json(results);
    });

})








































//post anbefaling 2
app.post("/nyAnbefaling/", (req, res) => {
    console.log(req.body)
    const navn = req.body.navn;
    const by = req.body.by;
    const kommentar = req.body.kommentar;

    mysqlConnection.query(
        "INSERT INTO suggestions (navn, by, kommentar) VALUES (?, ?, ?)",
        [navn, by, kommentar],
        (error, results) => {
            res.send("Anbefaling indsendt");
        }
    );
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});