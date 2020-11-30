const apiClient = require('../apiClient');
const convert = require('xml-js');
const fs = require('fs');
const webServiceUtility = require('../ws410/utility/webserviceUtility');


let path = {"deliveryCharge": "test/api/hybrisV6/resources/payload/deliveryCharge.xml"};
let options = {compact: true,};

const delivery = {

    excludeDeliveryCharge: () => {
        let url = webServiceUtility.getWebServiceEndpoint();
        let endpoints = delivery.getDeliveryChargeEndpoint();

        const payload = fs.readFileSync(path.deliveryCharge, {encoding: 'utf-8'});
        return apiClient.makeRequest('PUT', url + endpoints.deliveryCharge, 'text/xml',payload);
    },

    includeDeliveryCharge: () => {
        let url = webServiceUtility.getWebServiceEndpoint();
        let endpoints = delivery.getDeliveryChargeEndpoint();

        const deliveryChargeXml = fs.readFileSync(path.deliveryCharge, {encoding: 'utf-8'});
        let string = convert.xml2json(deliveryChargeXml, options);
        let json = JSON.parse(string);

        json['b2bunit']['deliveryChargeExcludeOffday'] = 'false';
        json['b2bunit']['deliveryChargeExcludeSameday'] = 'false';
        let payload = convert.json2xml(json, options);

        return apiClient.makeRequest('PUT', url + endpoints.deliveryCharge, 'text/xml', payload);
    },

    getDeliveryChargeEndpoint: () => {
        return {"deliveryCharge": envConfig.url.basestores + envConfig.url.store + envConfig.url.b2bunits + envConfig.users.soldTo.uid};
    }
};

module.exports = delivery;