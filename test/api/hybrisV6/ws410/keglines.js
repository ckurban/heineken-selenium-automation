const apiClient = require('../apiClient');
const webServiceUtility = require('../ws410/utility/webserviceUtility');

module.exports = new class kegLines {

    retrieveRecentlyCreatedKeglines () {
        const query = "emptykeglines?emptykeglines_query={creationtime} > '";
        const url = webServiceUtility.retrieveBaseUrlWithoutEndpoints() + envConfig.url.webservicesEndpoint;
        return apiClient.makeRequest('GET',  url + query + this.generateDateNowWithTimeInThePast() + "'");
    }

    generateDateNowWithTimeInThePast () {
        let date = new Date();
        date.setMinutes(date.getMinutes() - 1);
        return date.toISOString();
    }
};