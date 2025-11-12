const express = require('express')
const app = express()
const port = 3000

app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: false}))

const Controller = require('./controllers/controller.js')

app.get('/', Controller.getShoes)

app.listen(port, () => {
  console.log(`Running on localhost http://${port}`)
})
