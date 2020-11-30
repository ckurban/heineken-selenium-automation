module.exports = new class ProductUtility {

    set product(product) {
        return this._product = product;
    }

    get product() {
        return this._product;
    }
};