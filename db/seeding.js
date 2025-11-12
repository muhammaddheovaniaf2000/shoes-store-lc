const pool = require('./config')
const fs = require('fs').promises

async function seeding() {
    try {

        //! ===== DATA UNTUK CATEGORIES =====
        let dataCategories = JSON.parse(await fs.readFile('./data/categories.json', 'utf-8'))
        dataCategories = dataCategories.map(el => {
            return`('${el.name}')`
        })

        let insCategories = `
        INSERT INTO "Categories" (name)
            VALUES ${dataCategories}
        `



        //! ===== DATA UNTUK CATEGORIES =====
        let dataShoes = JSON.parse(await fs.readFile('./data/shoes.json', 'utf-8'))
        dataShoes = dataShoes.map(el => {
            return`('${el.name}', '${el.categoryId}', '${el.minSize}', '${el.maxSize}', '${el.status}')`
        })

        let insShoes= `            
        INSERT INTO "Shoes" (name, "categoryId", "miniSize", "maxSize", status)
        VALUES ${dataShoes}
        `


        await pool.query(insCategories)
        console.log("SUCCCESS SEEDING CATEGORIES");

        await pool.query(insShoes)
        console.log("SUCCCESS SEEDING SHOES");


    } catch (err) {
        console.log('ERROR DI SEEDING');
        console.log(err);
    }
}

seeding()