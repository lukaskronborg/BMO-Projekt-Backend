
import mysql from "mysql2/promise";
import * as cheerio from "cheerio";

// Connect to your MySQL database
const db = await mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

// Wait between requests
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Retrieve image and caption from an Instagram post
async function scrapeInstagramPost(postUrl) {
    const response = await fetch(postUrl, {
        headers: {
            "Accept-Language": "en-US,en;q=0.9"
        },
        redirect: "follow"
    });

    if (!response.ok) {
        throw new Error(`Instagram returned status ${response.status}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const imageUrl = $('meta[property="og:image"]').attr("content");
    const caption = $('meta[property="og:description"]').attr("content");

    return {
        imageUrl: imageUrl || null,
        caption: caption || null
    };
}

// Get all existing Instagram URLs from MySQL
async function scrapeAllPosts() {
    try {
        const [posts] = await db.execute(`
            SELECT bageri_id, Link
            FROM bollemedost
        `);

        console.log(`Found ${posts.length} posts`);

        for (const post of posts) {
            try {
                console.log(`Scraping: ${post.Link}`);

                // Retrieve Instagram information
                const data = await scrapeInstagramPost(post.Link);
                const cleanedCaption = cleanCaption(data.caption)
                if (!data.imageUrl && !data.caption) {
                    console.log("No metadata found. Skipping this post.");
                    continue;
                }

                // Clean the caption from likes and such
                function cleanCaption(caption) {
                    return caption
                        .replace(/^\d+ likes?, \d+ comments? - bolle\.med\.ost on [^:]+: "/, "")
                        .replace(/"$/, "");
                }

                // Save information in MySQL
                await db.execute(`
                    UPDATE bollemedost
                    SET InstagramCaption = ?,
                        InstagramImageURL = ?
                    WHERE bageri_id = ?
                `, [
                    cleanedCaption,
                    data.imageUrl,
                    post.bageri_id
                ]);

                console.log("Successfully saved post!");

            } catch (error) {
                console.error("Could not retrieve post:", error.message);
            }

            // Wait 4 seconds before requesting the next post
            await delay(4000);
        }

        console.log("Finished scraping!");

    } finally {
        await db.end();
    }
}

scrapeAllPosts();
