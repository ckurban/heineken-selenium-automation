module.exports = new class RegistrationUtility {

    set email(email) {
        return this._email = email;
    }

    get email() {
        return this._email;
    }
};