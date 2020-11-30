const gdprPrivacyConsentPage =  {

    /**
     *  GDPR Privacy Consent page
     */

    pageId:                             {value : '.page-heinekenPrivacyConsentPage'},
    gdprPrivacyConsentForm:             {value : '[id="heinekenGDPRPrivacyConsentForm"]'},
    submitButton:                       {value : '[id="heinekenGDPRPrivacyConsentForm"] button[type="submit"]'},

    acceptGDPRConsent: () => {
        helpers.waitElementAppear(gdprPrivacyConsentPage.gdprPrivacyConsentForm.value);
        let consentFormExist = browser.isExisting(gdprPrivacyConsentPage.gdprPrivacyConsentForm.value);
        expect(consentFormExist).to.equal(true);
        helpers.clickElementFromListOfElements(gdprPrivacyConsentPage.submitButton.value, 0);
    },

    acceptGDPRConsentIfExist: () => {
        if (browser.isExisting(gdprPrivacyConsentPage.gdprPrivacyConsentForm.value)) {
            helpers.clickElementFromListOfElements(gdprPrivacyConsentPage.submitButton.value, 0);
        }
    },

    verifyGDPRPrivacyConsentFormDoesNotExist: () => {
        let consentFormExist = browser.isExisting(gdprPrivacyConsentPage.gdprPrivacyConsentForm.value);
        expect(consentFormExist).to.equal(false);
    },


};

module.exports = gdprPrivacyConsentPage;
