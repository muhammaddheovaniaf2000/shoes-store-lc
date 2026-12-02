const pool = require("../database/config")
const { Shoes, Category } = require("./class")

class Model {
    static async getShoes() {
        try {
            const query = `
                SELECT 
                    s.*,
                    c.name AS "categoryName"
                FROM
                    "Shoes" s
                INNER JOIN 
                    "Categories" c
                ON
                    s."CategoryId" = c.id
                ORDER BY id ASC;
            `

            let { rows } = await pool.query(query)
            //! CARA 1
            // let status = rows
            rows = rows.map(el => {
                return new Shoes(el.id, el.name, el.CategoryId, el.minSize, el.maxSize, el.status, el.categoryName)
            })
            
            
            //! CARA 2
            // rows = rows.map(({id, name, CategoryId, minSize, maxSize, status, categoryName}) => new Shoes(id, name, CategoryId, minSize, maxSize, status, categoryName))
            //! CARA 3      
            // rows = rows.map((el) => {
            //     const { id,
            //         name,
            //         CategoryId,
            //         minSize,
            //         maxSize,
            //         status,
            //         categoryName } = el
            //         return new Shoes(id, name, CategoryId, minSize, maxSize, status, categoryName)
            // })
            //! CARA 4
            // rows = Shoes.bulkCreateShoes(rows)
            //! CARA 5
            // rows = rows.map(el => {
            //     return Shoes.createShoes(el)
            // })
            return rows

        } catch (error) {
            throw error
        }
    }

    static async categories() {
        try {
            const query = `
                SELECT 
                    *
                FROM "Categories"
            `

            let { rows } = await pool.query(query)
            //! CARA 1
            rows = rows.map(el => {
                return new Category(el.id, el.name)
            })
            //! CARA 2
            // rows = rows.map(({id, name}) => new Shoes(id, name))
            //! CARA 3
            // rows = rows.map((el) => {
            //     const { id, name } = el
            //     return new Shoes(id, name)
            // })
            //! CARA 4
            // rows = Shoes.bulkCreateShoes(rows)
            //! CARA 5
            // rows = rows.map(el => {
            //     return Shoes.createShoes(el)
            // })
            
            return rows
        } catch (error) {
            throw error
        }
    }

    static async addShoes(name, category, minSize, maxSize, status) {
        try {
            let errors = Model.validationError(name, minSize, maxSize)
            if(errors.length > 0) {
                throw {
                    name: "validationErrors",
                    errors
                }
            }
            
            const query = `
                INSERT INTO "Shoes" (name, "CategoryId", "minSize", "maxSize", status)
                VALUES ($1, $2, $3, $4, $5)
            `

            let result = await pool.query(query, [ name, category, minSize, maxSize, status ])
            return result
        } catch (error) {
            throw error
        }
    }

    static async updateToAvailable(id) {
        try {
             const query = `
            UPDATE 
                "Shoes"
            SET
                status = 'Available'
            WHERE
                id = $1
        `

        let result = await pool.query(query, [id])
        return result
        } catch (error) {
            throw error
        }
    } 

    static async updateToDiscontinue(id) {
        try {
             const query = `
            UPDATE 
                "Shoes"
            SET
                status = 'Discontinued'
            WHERE
                id = $1
        `

        let result = await pool.query(query, [id])
        return result
        } catch (error) {
            throw error
        }
    }

    static async deleteShoes(id) {
        try {
            const selectQuery = `
                SELECT 
                    *
                FROM
                    "Shoes"
                WHERE
                    id = $1
            `
            let { rows } = await pool.query(selectQuery, [id])
            const errors = Model.validationDelete(rows[0].status)
            if(errors.length) {
                throw {
                    name: "validationErrors",
                    errors
                }
            }
            
            const deleteQuery = `
                DELETE
                FROM 
                    "Shoes"
                WHERE
                    id = $1
                RETURNING *
            `
            let deleted = await pool.query(deleteQuery, [id])
            
            return deleted
        } catch (error) {
            throw error
        }
    }

    static validationError(name, minSize, maxSize) {
        try {
            let errors = []
            if(!name || !name.trim()) {
                errors.push("Name is required!")
            } else {
                //? Regex /\s+/ digunakan agar pemisahan kata tetap bekerja meskipun user memasukkan beberapa spasi.
                let totalKata = name.split(/\s+/).length
                if (totalKata < 2) {
                    errors.push("Name must have at least two words")
                }
            }


            if(!minSize || isNaN(minSize) || !maxSize || isNaN(maxSize)) {
                errors.push("Min Size and Max Size must be a number!")
            }  else {
                let min = Number(minSize)
                let max = Number(maxSize)
                if(min >= max) {
                    errors.push("Max Size must be greater than Min Size")
                }
            }

            return errors
        } catch (error) {
            throw error
        }
    }

    static validationDelete(status) {
    let errors = []
    if (status !== "Discontinued") {
        errors.push("You can only delete Discontinued Shoes")
    }
    return errors
}
}


module.exports = Model