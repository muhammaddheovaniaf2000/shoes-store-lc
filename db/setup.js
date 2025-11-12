const pool = require('./config')

async function setup(){
    try {

        let createCategories = `
        CREATE TABLE IF NOT EXISTS "Categories" (
            id SERIAL PRIMARY KEY,
            name VARCHAR NOT NULL
        )
        `

        let createShoes = `
        CREATE TABLE IF NOT EXISTS "Shoes" (
            id SERIAL PRIMARY KEY,
            name VARCHAR NOT NULL,
            "categoryId" INTEGER,
            "miniSize" INTEGER NOT NULL,
            "maxSize" INTEGER NOT NULL,
            status VARCHAR NOT NULL,
                FOREIGN KEY ("categoryId")
                REFERENCES "Categories"(id)
                ON DELETE CASCADE
                ON UPDATE CASCADE
        )
        `
        
        let dropTable = `DROP TABLE IF EXISTS "Categories", "Shoes"`


        await pool.query(dropTable)
        console.log("SUCCESS DROP TABLE");

        await pool.query(createCategories)
        console.log("SUCCESS CREATE CATEGORIES");

        await pool.query(createShoes)
        console.log("SUCCESS CREATE SHOES");


    } catch (err) {
       console.log(err, '<---- ERROR DI SETUP'); 
    }
}

setup()