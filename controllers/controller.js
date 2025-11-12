const Model = require('../models/model')

class Controller{
    static async getShoes(req, res) {
        try {
            const shoes = await Model.getShoes
            res.render('home', { shoes })
        } catch (err) {
            console.log(err);            
            res.send(err)
        }
    }

}




module.exports = Controller