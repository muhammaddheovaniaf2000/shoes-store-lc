class Category {
    constructor(id, name) {
        this.id = id
        this.name = name
    }
}

class Shoe {
    constructor(id, name, categoryId, minSize, maxSize, status, categoryName){
        this.id = id
        this.name = name
        this.categoryId = categoryId
        this.minSize = minSize
        this.maxSize = maxSize
        this.status = status
        this.categoryId = categoryId
    }

    get Size() {
        return`${this.minSize} - ${this.maxSize}`
    }
}

module.exports = { Category, Shoe }