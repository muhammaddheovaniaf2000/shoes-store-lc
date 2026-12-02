require('dotenv').config()

const express = require('express')
const app = express()
const port = process.env.PORT || 3000

app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: false}))

const Controller = require('./controllers/controller.js')

app.get('/', Controller.getShoes)
app.get('/shoes/add', Controller.shoesForm)
app.post('/shoes/add', Controller.addShoes)
app.get('/shoes/status/:id/available', Controller.shoesAvailable)
app.get('/shoes/status/:id/discontinue', Controller.shoesDiscontinue)
app.get('/shoes/delete/:id', Controller.shoesDelete)


app.listen(port, () => {
    console.log(`Running on http://localhost:${port}`);
})