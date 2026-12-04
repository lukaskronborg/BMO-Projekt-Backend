import mysql from "mysql2";
import fs from "node:fs";

// Indlæs tidligere API-resultater, så samme søgning ikke gentages
const cache = fs.existsSync("geocoding-cache.json")
    ? JSON.parse(fs.readFileSync("geocoding-cache.json", "utf8"))
    : {}

// Opret forbindelse til MySQL-databasen
const mysqlConnection = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

// Tilpas geografiske søgninger til API'et
const locations = {
    "Reffen": "Refshaleøen, København, Denmark",
    "Nordvest": "København NV, Denmark",
    "Indre by": "København, Denmark",
    "Amager": "København, Denmark",
    "Nørrebro": "Nørrebro, København, Denmark",
    "Vesterbro": "Vesterbro, København, Denmark",
    "Østerbro": "Østerbro, København, Denmark",
    "Sydhavn": "Sydhavn, København, Denmark",
    "Valby": "Valby, København, Denmark",
    "Kastrup Lufthavn": "Copenhagen Airport, Denmark",
    "Rom": "Rome, Italy",
    "Nuuk": "Nuuk, Greenland",
    "Dunkerque": "Dunkerque, France",
    "Berlin": "Berlin, Germany",
    "Oaxaca": "Oaxaca, Mexico",
    "Paris": "Paris, France",
    "Bali": "Bali, Indonesia"
}

// Hent koordinater fra Nominatim (OpenStreetMap)
const getCoordinates = async (name, city) => {

    const location = locations[city] || city + ", Denmark"
    const search = name + ", " + location

    // Undersøg, om søgningen allerede findes i cachen
    if (Object.hasOwn(cache, search)) {
        return cache[search]
    }

    // Send en forespørgsel til API'et
    const response = await fetch(
        "https://nominatim.openstreetmap.org/search?format=json&q="
        + encodeURIComponent(search),
        {
            headers: {
                "User-Agent": "BMO-StudentProject/1.0"
            }
        }
    )

    // Kontrollér, om API-kaldet lykkedes
    if (!response.ok) {
        throw new Error("API-fejl: " + response.status)
    }

    const data = await response.json()

    // Gem koordinater, hvis API'et finder bageriet
    if (data.length === 0) {
        cache[search] = null
    } else {
        const latitude = data[0].lat
        const longitude = data[0].lon

        cache[search] = { latitude, longitude }
    }

    // Gem søgeresultatet i en lokal JSON-fil
    fs.writeFileSync(
        "geocoding-cache.json",
        JSON.stringify(cache, null, 2)
    )

    return cache[search]
}

// Hent alle bagerier, der mangler koordinater
const getAllCafes = () => {
    mysqlConnection.query(
        `SELECT bageri_id, Navn, \`By\`
         FROM bollemedost
         WHERE latitude IS NULL OR longitude IS NULL`,

        async (error, results) => {
            if (error) {
                console.log(error)
                mysqlConnection.end()
                return
            }

            try {
                // Gennemgå bagerierne ét ad gangen
                for (const cafe of results) {

                    const coordinates = await getCoordinates(
                        cafe.Navn,
                        cafe.By
                    )

                    console.log(cafe.Navn, coordinates)

                    // Opdater databasen, hvis koordinaterne er fundet
                    if (coordinates !== null) {
                        await mysqlConnection.promise().query(
                            `UPDATE bollemedost
                             SET latitude = ?, longitude = ?
                             WHERE bageri_id = ?`,
                            [
                                coordinates.latitude,
                                coordinates.longitude,
                                cafe.bageri_id
                            ]
                        )
                    }

                    // Pause mellem API-kald for at overholde
                    // Nominatims begrænsning på ét kald pr. sekund
                    await new Promise(
                        resolve => setTimeout(resolve, 1100)
                    )
                }

                console.log("Alle caféer er gennemgået!")

            } catch (error) {
                console.log(error)
            } finally {
                // Luk databaseforbindelsen
                mysqlConnection.end()
            }
        }
    )
}

// Funktionen blev anvendt til at indsamle koordinater.
// Funktionskaldet er nu kommenteret ud,
// da alle koordinater er registreret i databasen.

getAllCafes()