const xmlJsonConverter = require('xml-js');
const fs = require('fs');

const webserviceUtility = {

    getWebServiceEndpoint: () => {
        return webserviceUtility.retrieveBaseUrlWithoutEndpoints() + envConfig.url.webservicesEndpoint;
    },

    retrieveBaseUrlWithoutEndpoints: () => {
        let baseUrl = browser.options.baseUrl;
        // regex will remove the endpoints (e.g. /huk/en/GBP) from url

        if (baseUrl.includes('devblue-fr') || baseUrl.includes('qablue-fr')|| baseUrl.includes('accnew')) {
            return baseUrl.replace(/(\/..\/...\/..\/...)/, '');
        } else {
            return baseUrl.replace(/(\/...\/..\/...)/, '');
        }
    },

    constructCronjobPayload: (filePath, cronjobName) => {
        const file = fs.readFileSync(filePath, {encoding: 'utf-8'});
        const options = {compact: true};
        let fileAsJson = xmlJsonConverter.xml2json(file, options);
        const cronjobJson = JSON.parse(fileAsJson);
        cronjobJson['cronjob']['code'] = cronjobName;
        return xmlJsonConverter.json2xml(cronjobJson, options);
    },

    readFile: (filePath) => {
        return fs.readFileSync(filePath, {encoding: 'utf-8'})
    }
};
module.exports = webserviceUtility;