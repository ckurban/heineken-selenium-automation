module.exports = new class CustomerUtility {

    set customer(customerUid) {
        this._customer = customerUid;
    }

    get customer() {
        return this._customer;
    }

};