const { Category, Shoe } = require ('../models/class')
const pool = require('../db/config')

class Model {
    static async getShoes(){
       try {
        let query =`
        SELECT s.*,
        c.name AS "categoryName"
        FROM 
        "Shoes" s
        JOIN 
        "Categories" c
        ON
        s."categoryId" = c.id 
        ORDER BY 
        s.id;
                `

        const { rows } = await pool.query(query);
            rows = rows.map(el => {
                return new Shoe(el.id, el.name, el.categoryId, el.minSize, el.maxSize, el.status, el.categoryName)
            })
            return rows
       } catch (err) {
        console.log(err);
        throw err
        
       }
    }


    static async addShoes(){
        try {
         let query =`
                INSERT INTO "Shoes" ("name", "categoryId", "minSize", "maxSize", "status")
                VALUES ($1, $2, $3, $4, $5)
                 `
                await pool.query(query, [name, categoryId, minSize, maxSize, status])
        } catch (err) {
         console.log(err);
         throw err
         
        }
     }
 



}

module.exports = Model