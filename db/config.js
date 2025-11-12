const { Pool } = require('pg')
 
const pool = new Pool({
  user: 'postgres',
  password: 'dheovani29',
  host: 'localhost',
  port: 5432,
  database: 'shoestore',
  idleTimeoutMillis: 500
})


module.exports = pool


async function test(){
    console.log(await pool.query('SELECT NOW()'));
}
// test()