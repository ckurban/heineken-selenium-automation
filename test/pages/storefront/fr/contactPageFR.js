const contactPage = require('../contactPage');
const browserTextUtility = require('../../../utils/browserTextUtility');


const contactPageFR =  {

    invalidPhoneNumberErrorMessage:                 {value : 'Entrer un numéro de téléphone valide'},
    successMessage:                                 {value : 'Merci, votre message a bien été envoyé.'},

    verifyErrorMessage: () => {
        let element = helpers.getLastElementFromListOfElements(contactPage.errorMessage.value);
        let displayed = browser.elementIdDisplayed(element.ELEMENT).value;
        expect(displayed).to.equal(true);

        let actualMessage = browserTextUtility.getElementTextFromListOfElements(contactPage.errorMessage.value, 0);
        expect(actualMessage).to.equal(contactPageFR.invalidPhoneNumberErrorMessage.value);

    },

    verifySuccessMessage: () => {
        let element = helpers.getLastElementFromListOfElements(contactPage.successMessage.value);
        let displayed = browser.elementIdDisplayed(element.ELEMENT).value;
        expect(displayed).to.equal(true);

        let actualMessage = browserTextUtility.getElementTextFromListOfElements(contactPage.successMessage.value, 0);
        expect(actualMessage).to.equal(contactPageFR.successMessage.value);

    }
};

module.exports = contactPageFR;
