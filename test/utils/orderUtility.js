module.exports = new class OrderUtility {

    set orderNumber(orderNumber) {
        return this._orderNumber = orderNumber;
    }

    get orderNumber() {
        return this._orderNumber;
    }

    set orderTotal(total) {
        return this._total = total;
    }

    get orderTotal () {
        return this._total;
    }

};
