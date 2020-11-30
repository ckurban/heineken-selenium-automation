const apiClient = require('./apiClient');
const webservice = require('./ws410/utility/webserviceUtility');
const fs = require('fs');
const impexes = JSON.parse(fs.readFileSync('./impexes/impex.json', 'utf8'));

const impexImport = {

    constructPayload: (impex) => {
        let endpoint = webservice.retrieveBaseUrlWithoutEndpoints() + envConfig.api.impexImport;

        let body = {
            "scriptContent": impex,
            "validationEnum": "IMPORT_STRICT",
            "maxThreads": 8,
            "encoding": "UTF-8",
            "legacyMode": false,
            "enableCodeExecution": false,
            "distributedMode": false,
            "sldEnabled": false
        };
        return apiClient.postRequest(endpoint, body, 'application/json');
    },

    orderSimulate: (condition) => {
        let impex;
	    let orderImpex = impexes['orderSimulate'];
	    let query = orderImpex.query;
	    let data = impexImport.replacePlaceholder(orderImpex.data, "{condition}", condition);
        impex = query + data;

        return impexImport.constructPayload(impex);
    },

    unblockIP: () => {
        let impex = impexes['unblockIP'];
	    let query = impex.query;

        return impexImport.constructPayload(query);
    },

    changeFeatureForStore: (key, condition, store) => {
        let impex, data;

	    let captchaImpex = impexes['changeFeatureForStore'];
	    let query = impexImport.replacePlaceholder(captchaImpex.query, "{store}", store);
	    data = impexImport.replacePlaceholder(captchaImpex.data, "{key}", key);
	    data = impexImport.replacePlaceholder(data, "{condition}", condition);

        impex = query + data;

        impexImport.constructPayload(impex);
    },

    resetDefaultPriceLinesFeaturesForStore:(store) => {
        let impex;
        let impexPriceLines = [];
        let impexPriceLinesSeparator = "\n";

	    let resetDefaultPriceLinesFeaturesForStore = impexes['resetDefaultPriceLinesFeaturesForStore'];
	    let query = impexImport.replacePlaceholder(resetDefaultPriceLinesFeaturesForStore.query, "{store}", store);

        for (let key in envConfig.defaultPriceLinesFeatures) {
            let value = envConfig.defaultPriceLinesFeatures[key];
            impexPriceLines.push(impex.generateImpexPriceLineFeature(key, value));
        }

        impex = query +
            impexPriceLines.join(impexPriceLinesSeparator);

        return impexImport.constructPayload(impex);
    },

    generateImpexPriceLineFeature:(key, value) => {
        return ";; "+ key +"; "+ value+ ";";
    },

    replacePlaceholder: (obj, key, data) => {
        let formattedValue = key;
	    let replacedString;
	    replacedString = obj.replace(formattedValue, data);
	    return replacedString;

    }
};
module.exports = impexImport;