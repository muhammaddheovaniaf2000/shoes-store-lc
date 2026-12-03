const Model = require('../models/model')

class Controller{
    static async getShoes(req, res) {
        try {
            const { errors } = req.query
            const data = await Model.getShoes()
            
            res.render('home', { shoes: data, errors})
        } catch (err) {
            console.log(err);            
            res.send(err)
        }
    }

    static async shoesForm(req, res) {
        try {
            const { errors } = req.query
            const categories = await Model.categories()
            const data = await Model.getShoes()

            res.render('shoesForm', { shoes: data, categories, errors })
        } catch (err) {
            console.log(err);
            res.send(err)
        }
    }

    static async addShoes(req, res) {
        try {
            const { name, category, minSize, maxSize, status } = req.body
            console.log(req.body);
            
            await Model.addShoes(name, category, minSize, maxSize, status)
            res.redirect("/")
        } catch (error) {
            console.log(error);
            if(error.name === "validationErrors") {
                res.redirect(`/shoes/add?errors=${error.errors}`)
            } else {
                res.send(error)
            }
        }
    }

    static async shoesAvailable(req, res) {
        try {
            const { id } = req.params
            await Model.updateToAvailable(id)
            res.redirect("/")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async shoesDiscontinue(req, res) {
        try {
            const { id } = req.params
            await Model.updateToDiscontinue(id)
            res.redirect("/")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async shoesDelete(req, res) {
        try {
            const { id } = req.params
            await Model.deleteShoes(id)
            res.redirect("/")
            
        } catch (error) {
            console.log(error);
            if(error.name === "validationErrors") {
                res.redirect(`/?errors=${error.errors}`)
            } else {
                res.send(error)
            }
        }
    }
}




module.exports = Controller