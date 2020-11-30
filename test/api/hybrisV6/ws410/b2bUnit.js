const apiClient = require('../apiClient');
const fs = require('fs');
const webServiceUtility = require('../ws410/utility/webserviceUtility');
const hidePricesPayLoadXml = 'test/api/hybrisV6/resources/payload/hidePrices.xml';
const convert = require('xml-js');
let options = {compact: true,};

const b2bUnit = {

    hidePricesForB2bUnit: () => {
        let url = webServiceUtility.getWebServiceEndpoint();
        const endpoint = "b2bunits/" + envConfig.b2bUnit.soldto1;
        const payload = fs.readFileSync(hidePricesPayLoadXml, {encoding: 'utf-8'});
        return apiClient.makeRequest('PUT', url + endpoint, 'text/xml', payload);
    },

    showPricesForB2bUnit: (b2bUnit) => {
        let url = webServiceUtility.getWebServiceEndpoint();
        const endpoint = "b2bunits/" + b2bUnit;
        const payload = fs.readFileSync(hidePricesPayLoadXml, {encoding: 'utf-8'});
        let json = JSON.parse(convert.xml2json(payload, options));
        json['b2bunit']['hidePrices'] = 'false';
        let payloadToXml = convert.json2xml(json, options);
        return apiClient.makeRequest('PUT', url + endpoint, 'text/xml', payloadToXml);
    }
};

module.exports = b2bUnit;