const Model = require('../models/model')

class Controller{
    static async getShoes(req, res) {
        try {
            const shoes = await Model.getShoes
            // console.log(shoes);
            res.render('home', { shoes })
        } catch (err) {
            console.log(err);            
            res.send(err)
        }
    }

    static async addShoes(req, res) {
        try {
            const addShoes = await Model.addShoes()
        } catch (err) {
            console.log(err);
            res.send(err)
        }
    }


}




module.exports = Controller