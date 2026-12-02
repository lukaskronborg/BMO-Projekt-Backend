// Lav enviromental variables //
// npm install mysql2 //
import mysql from "mysql2";
import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());

app.use(cors());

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

// top 5 per bydel
app.get("/top5/bydel/:by", (req, res)=>{
    mysqlConnection.query("SELECT navn, BMO_Score FROM bollemedost WHERE `by` = ? ORDER BY BMO_Score DESC LIMIT 5",
        [req.params.by],
        (error, results)=> {
        res.json(results);
    })
})





















// SPIN THE WHEEL //
app.get("/spinTheWheel", (req, res) => {

    const byNavn = req.query.by;
    mysqlConnection.query("SELECT Navn FROM bollemedost WHERE `By` = ? ORDER BY RAND() LIMIT 10",
    [byNavn],
    (error, results) => {
        res.json(results);
    });

})


















app.get("/instagramPost", async (req, res) => {

    const postUrl = req.query.url;

    try {
        const response = await fetch(
            `https://graph.facebook.com/v27.0/instagram_oembed?url=${encodeURIComponent(postUrl)}`
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(400).json(data);
        }

        res.json(data);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Something went wrong" });
    }
});





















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

//post BMO score
 function BMOberegning(bolle, ost, smor) {
     const vaegtet = (3 * bolle + 2 * ost + 1 * smor) / 6;
     const max = Math.max(bolle, ost, smor);
     const min = Math.min(bolle, ost, smor);
     const straf = (max - min) / 12;

     return Number((vaegtet - straf).toFixed(2));
 }

 app.post("/nyBMOscore", (req, res) => {
     const bolle = Number(req.body.bolle);
     const ost = Number(req.body.ost);
     const smor = Number(req.body.smor);

     const score = BMOberegning(bolle, ost, smor);

     mysqlConnection.query(
         "INSERT INTO BMOscore (bolle, ost, smor) VALUES (?, ?, ?)",
         [bolle, ost, smor],
         () => {
             res.json({ bolle, ost, smor, bmo_score: score });
         }
     );
 });


 //post KIT score
  function KITberegning(bolle, ost, smor, sodt, kaffe) {
      const vaegtet = (3 * bolle + 2 * ost + 1 * smor + 2 * sodt + 1 * kaffe) / 9;
      const max = Math.max(bolle, ost, smor, sodt, kaffe);
      const min = Math.min(bolle, ost, smor, sodt, kaffe);
      const straf = (max - min) / 18;
  
      return Number((vaegtet - straf).toFixed(2));
  }
  
  app.post("/nyKITscore", (req, res) => {
      const bolle = Number(req.body.bolle);
      const ost = Number(req.body.ost);
      const smor = Number(req.body.smor);
      const sodt = Number(req.body.sodt);
      const kaffe = Number(req.body.kaffe);
  
      const score = KITberegning(bolle, ost, smor, sodt, kaffe);
  
      mysqlConnection.query(
          "INSERT INTO KITscore (bolle, ost, smor, sodt, kaffe) VALUES (?, ?, ?, ?, ?)",
          [bolle, ost, smor, sodt, kaffe],
          () => {
              res.json({ bolle, ost, smor, sodt, kaffe, kit_score: score });
          }
      );
  });

    app.listen(3000, () => {
    console.log("Server is running on port 3000");
});