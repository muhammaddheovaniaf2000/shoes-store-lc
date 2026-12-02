class Category {
    constructor(id, name) {
        this.id = id
        this.name = name
    }
}

class Shoes {
    constructor(id, name, categoryId, minSize, maxSize, status, categoryName){
        this.id = id
        this.name = name
        this.categoryId = categoryId
        this.minSize = minSize
        this.maxSize = maxSize
        this.status = status
        this.categoryId = categoryId
        this.categoryName = categoryName
    }

    get allSize () {
        return `${this.minSize} - ${this.maxSize} `
    }

    // allSize () {
    //     return `${this.minSize} - ${this.maxSize} `
    // }

    static createShoes(obj) {
        const { id, name, CategoryId, minSize, maxSize, status, categoryName } = obj
        return new Shoes(id, name, CategoryId, minSize, maxSize, status, categoryName)
    }

    static bulkCreateShoes(arrOfObj) {
        return arrOfObj.map(objShoes => {
            const { id, name, CategoryId, minSize, maxSize, status, categoryName } = objShoes
            return new Shoes(id, name, CategoryId, minSize, maxSize, status, categoryName)
        })
    }
}

module.exports = { Category, Shoes }