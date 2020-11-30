const apiClient = require('../apiClient');
const fs = require('fs');
const webServiceUtility = require('../ws410/utility/webserviceUtility');


let path = {
    "enableDeliveryRestriction": "test/api/hybrisV6/resources/payload/enableDeliveryRestriction.xml",
    "disableDeliveryRestriction":"test/api/hybrisV6/resources/payload/disableDeliveryRestriction.xml",
};

module.exports = new class deliveryRestriction {

    enableDeliveryRestriction() {
        const url = webServiceUtility.getWebServiceEndpoint() + envConfig.url.productDeliveryRestriction;
        const payload = webServiceUtility.readFile(path.enableDeliveryRestriction);
        return apiClient.makeRequest('PUT', url, 'text/xml', payload);
    }

    disableDeliveryRestriction() {
        const url = webServiceUtility.getWebServiceEndpoint() + envConfig.url.productDeliveryRestriction;
        const payload = webServiceUtility.readFile(path.disableDeliveryRestriction);
        return apiClient.makeRequest('PUT', url, 'text/xml', payload);
    }
};