const apiClient = require('../apiClient');
const fs = require('fs');
const convert = require('xml-js');
const webServiceUtility = require('../ws410/utility/webserviceUtility');
let filePath = {
    "privacyConsent": "test/api/hybrisV6/resources/payload/privacyConsent.xml",
    "disableConsentGlobally": "test/api/hybrisV6/resources/payload/disableConsentGlobally.xml",
    "enableConsentGlobally": "test/api/hybrisV6/resources/payload/enableConsentGlobally.xml",
};

const endpoints = {
    "privacyConsent": 'privacyconsents/',
    "privacyConsentQuery": 'privacyconsents?privacyconsents_query={customeruid} LIKE \'',
    "site": "cmssites/"
};

let options = {compact: true};

const consent = {

    disableConsentFormForCmsSite: async () => {
        const endpoint = webServiceUtility.getWebServiceEndpoint() + endpoints.site + envConfig.url.store;
        const payload = fs.readFileSync(filePath.disableConsentGlobally, {encoding: 'utf-8'});
        return apiClient.makeRequest('PUT', endpoint, 'text/xml', payload);
    },

    enableConsentFormForCmsSite: async () => {
        const endpoint = webServiceUtility.getWebServiceEndpoint() + endpoints.site + envConfig.url.store;
        const payload = fs.readFileSync(filePath.enableConsentGlobally, {encoding: 'utf-8'});
        return apiClient.makeRequest('PUT', endpoint, 'text/xml', payload);
    },
    
    disagreeToGDPRConsent: async () => {
        let file = fs.readFileSync(filePath.privacyConsent, {encoding: 'utf-8'});
        await consent.getPrivacyConsentKey().then(pk => {
            if (pk !== undefined || pk !== null) {
                return consent.changePrivacyConsent(file, 'false', pk);
            }
        });
    },

    agreeToGDPRConsent: async () => {
        let file = fs.readFileSync(filePath.privacyConsent, {encoding: 'utf-8'});
        await consent.getPrivacyConsentKey().then(pk => {
            if (pk !== undefined || pk !== null) {
                return consent.changePrivacyConsent(file, 'true', pk);
            }
        });
    },

    changePrivacyConsent: (file, consent, pk) => {
        let url = webServiceUtility.getWebServiceEndpoint();
        let xmlAsJson = convert.xml2json(file, options);
        let payloadAsJSon = JSON.parse(xmlAsJson);

        payloadAsJSon['privacyconsent']['consentAgreed']['_text'] = consent;
        payloadAsJSon['privacyconsent']['_attributes']['pk'] = pk;

        let payloadAsXml = convert.json2xml(payloadAsJSon, options);

        let endpoint = url + endpoints.privacyConsent + pk;
        return apiClient.makeRequest('PUT', endpoint, 'text/xml', payloadAsXml);
    },

    getPrivacyConsentKey: async () => {
        let url = webServiceUtility.getWebServiceEndpoint();
        const response = await apiClient.makeRequest('GET', url + endpoints.privacyConsentQuery + envConfig.users.shipTo.username + "'");
        return response.privacyconsents.privacyconsent !== undefined ? response.privacyconsents.privacyconsent.pk : null;
    },
};

module.exports = consent;