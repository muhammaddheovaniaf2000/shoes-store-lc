const pool = require('./config')

const fs = require('fs').promises

async function seeding() {
    try {
        let dataCategory = JSON.parse(await fs.readFile('./data/categories.json', 'utf-8'))
        let dataShoes = JSON.parse(await fs.readFile('./data/shoes.json', 'utf-8'))

        let insertCategory = `
        INSERT INTO "Categories" (name)
        VALUES ($1)
        `

        let insertShoes = `
        INSERT INTO "Shoes" (name, "CategoryId", "minSize", "maxSize", status)
        VALUES ($1, $2, $3, $4, $5)
        `

        for (const el of dataCategory) {
            await pool.query(insertCategory, [el.name])
        }

        for (const el of dataShoes) {
            await pool.query(insertShoes, [
                el.name,
                el.categoryId,
                el.minSize,
                el.maxSize,
                el.status
            ])
        }

        console.log("SUCCESS SEEDING DATA CATEGORIES");
        console.log("SUCCESS SEEDING DATA SHOES");
    } catch (error) {
        console.log(error);

    }
}

seeding()