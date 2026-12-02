const pool = require("./config");

let category = `
    CREATE TABLE IF NOT EXISTS "Categories" (
        id SERIAL PRIMARY KEY,
        name VARCHAR NOT NULL
    )
`

let shoes = `
     CREATE TABLE IF NOT EXISTS "Shoes" (
        id SERIAL PRIMARY KEY,
        name VARCHAR NOT NULL,
        "CategoryId" INTEGER NOT NULL,
        "minSize" INTEGER NOT NULL,
        "maxSize" INTEGER NOT NULL,
        status VARCHAR NOT NULL,
            FOREIGN KEY("CategoryId")
            REFERENCES "Categories" (id)
            ON DELETE CASCADE
            ON UPDATE CASCADE
    )
`

let drop = `
    DROP TABLE IF EXISTS "Shoes", "Categories"
`

async function setup() {
    try {
        await pool.query(drop)
        console.log("SUCCESS DROP TABLE");

        await pool.query(category)
        console.log("SUCCESS CREATE TABLE CATEGORIES");

        await pool.query(shoes)
        console.log("SUCCESS CREATE TABLE SHOES");
        
    } catch (error) {
        console.log(error);
    }
}

setup()