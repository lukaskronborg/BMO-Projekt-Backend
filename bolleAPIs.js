// Lav enviromental variabless //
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

// Alle anmeldelser
app.get("/bmo/alle-anmeldelser", (req, res)=>{
    mysqlConnection.query("SELECT * FROM bollemedost", (error, results)=> {
        console.log(results)
        res.json(results);
    })
})
// top 3 til medaljer på kortet
app.get("/bmo/top3", (req, res)=>{
    mysqlConnection.query("SELECT bageri_id, navn, BMO_Score, RANK () OVER(ORDER BY BMO_Score DESC) AS placering FROM bollemedost WHERE kategori != 'Lukket' ORDER BY BMO_Score DESC LIMIT 5", (error, results)=> {
        res.json(results);
    })
})

// top 5 steder
app.get("/top5", (req, res)=>{
    mysqlConnection.query("SELECT navn, BMO_Score FROM bollemedost ORDER BY BMO_Score DESC LIMIT 5", (error, results)=> {
        console.log(results)
        res.json(results);
    })
})

//Filter
// Den del hvor jeg filtrerer med brugerens afstand er brugt med hjælp fra ChatGPT, men resten er lavet selvstændigt
app.get('/bmo/filters', (req, res) => {
    const bmoPrice = req.query.bmo_pris || 999
    const kitPrice = req.query.kit_pris || 999
    const minBmoScore = req.query.bmo_score || 0
    const minKitScore = req.query.kit_score || 0
    const cafeName = (req.query.navn || '') + '%'
    const latitude = req.query.latitude
    const longitude = req.query.longitude
    const distance = req.query.distance

    let sql = "SELECT * FROM bollemedost WHERE navn LIKE ? AND (Pris_kit <= ? OR Pris_kit IS NULL) AND (Pris_BMO <= ? OR Pris_BMO IS NULL) AND KIT_Score >= ? AND BMO_Score >= ?"
    const params = [
        cafeName,
        kitPrice,
        bmoPrice,
        minKitScore,
        minBmoScore
    ]
    if (latitude && longitude && distance) {
        sql += " AND ST_Distance_Sphere(POINT(longitude, latitude), POINT(?, ?)) <= ?"

        params.push(longitude, latitude, distance * 1000)
    }
    mysqlConnection.query(sql, params, (error, results) => {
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
    mysqlConnection.query("SELECT bageri_id, Navn FROM bollemedost WHERE `By` = ? ORDER BY RAND() LIMIT 10",
    [byNavn],
    (error, results) => {
        if (error) {
            console.log(error);
        }
        res.json(results);
    });

})

app.get("/morgenRutine", (req, res) => {

    const bageriId = req.query.bageri_id;

    mysqlConnection.query(
        "SELECT b.Navn, m.sang, m.drik, m.gåtur FROM bollemedost AS b JOIN morgen_rutine AS m ON b.bageri_id = m.bageri_id WHERE b.bageri_id = ?",
        [bageriId],
        (error, results) => {

            if (error) {
                console.log(error);
            }

            res.json(results);
        }
    );
});



// API til insta værdierne //
app.get("/instaPosts", (req, res) => {
    mysqlConnection.query("SELECT Navn, InstagramCaption, InstagramImageURL, BMO_Score, KIT_Score, Link, `Besøgt den` FROM bollemedost ORDER BY `Navn` ASC",
        (error, results) => {
            if (error) {
                console.log(error)
            }
        res.json(results)
        })
})



































//post anbefaling 2
app.post("/nyAnbefaling/", function(req, res) {
    console.log(req.body);
    const navn = req.body.navn;
    const by = req.body.by;
    const kommentar = req.body.kommentar;

    mysqlConnection.query(
        "INSERT INTO anbefalinger (navn, by_navn, kommentar) VALUES (?, ?, ?)",
        [navn, by, kommentar],
        function(error, results) {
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
     const sted_navn = req.body.sted_navn || "";
     const bolle = Number(req.body.bolle);
     const ost = Number(req.body.ost);
     const smor = Number(req.body.smor);

     const score = BMOberegning(bolle, ost, smor);

     mysqlConnection.query(
         "INSERT INTO BMOscore (sted_navn, bolle, ost, smor) VALUES (?, ?, ?, ?)",
         [sted_navn, bolle, ost, smor],
         () => {
             res.json({ sted_navn, bolle, ost, smor, bmo_score: score });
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
      const sted_navn = req.body.sted_navn || "";
      const bolle = Number(req.body.bolle);
      const ost = Number(req.body.ost);
      const smor = Number(req.body.smor);
      const sodt = Number(req.body.sodt);
      const kaffe = Number(req.body.kaffe);
  
      const score = KITberegning(bolle, ost, smor, sodt, kaffe);
  
      mysqlConnection.query(
          "INSERT INTO KITscore (sted_navn, bolle, ost, smor, sodt, kaffe) VALUES (?, ?, ?, ?, ?, ?)",
          [sted_navn, bolle, ost, smor, sodt, kaffe],
          () => {
              res.json({ sted_navn, bolle, ost, smor, sodt, kaffe, kit_score: score });
          }
      );
  });


app.get("/bmoScores", (req, res) => {
    mysqlConnection.query(
        "SELECT sted_navn, bolle, ost, smor FROM BMOscore",
        (error, results) => {
            if (error || !results) {
                return res.json([]);
            }

            const scoresMedBeregning = results.reverse().map(({ sted_navn, bolle, ost, smor }) => ({
                sted_navn,
                bolle,
                ost,
                smor,
                bmo_score: BMOberegning(Number(bolle), Number(ost), Number(smor))
            }));

            res.json(scoresMedBeregning);
        }
    );
});

app.get("/KITScores", (req, res) => {
    mysqlConnection.query(
        "SELECT sted_navn, bolle, ost, smor, sodt, kaffe FROM KITscore",
        (error, results) => {
            if (error || !results) {
                return res.json([]);
            }

            const scoresMedBeregning = results.reverse().map(({ sted_navn, bolle, ost, smor, sodt, kaffe }) => ({
                sted_navn,
                bolle,
                ost,
                smor,
                sodt,
                kaffe,
                KIT_score: KITberegning(Number(bolle), Number(ost), Number(smor), Number(sodt), Number(kaffe))
            }));

            res.json(scoresMedBeregning);
        }
    );
});





app.get("/top3/kitscore", (req, res)=>{
    const kitScore = req.params.kit_score
    mysqlConnection.query("SELECT navn, kit_score FROM bollemedost ORDER BY KIT_Score DESC LIMIT 3",
        [kitScore],
        (error, results)=>{
            res.json(results)
        });
});


app.get("/ostetype", (req, res)=>{
    const osteType = req.params.oste_type
    mysqlConnection.query("SELECT oste_type, COUNT(*) AS antal FROM bollemedost WHERE oste_type != 'Ukendt' GROUP BY oste_type ORDER BY antal DESC LIMIT 5",
        [osteType],
        (error, results)=>{
            res.json(results)
        });
});

//Stemme funktionen til poll af fremtidige besøg
app.get("/kommende-besoeg", (req, res)=>{
    mysqlConnection.query("SELECT * FROM kommende_besoeg ORDER BY navn ASC",
        (error, results)=>{
            if (error) {
                return res.send("fejl")
            }
            res.json(results)
        });
});

app.post("/stem/:id", (req, res) => {
    const id = req.params.id
    mysqlConnection.query("UPDATE kommende_besoeg SET stemmer = stemmer + 1 WHERE id = ?",
    [id],
        (error, results) => {
            if (error) {
                return res.send("fejl")
            }
        res.json(results)
        })

})

app.delete("/stem/:id", (req, res) => {
    const id = req.params.id
    mysqlConnection.query("UPDATE kommende_besoeg SET stemmer = stemmer - 1 WHERE id = ? AND stemmer > 0",
        [id],
        (error, results) => {
            if (error) {
                return res.send("fejl")
            }
            res.json(results)
        })
})

    app.listen(3000, () => {
    console.log("Server is running on port 3000");
});