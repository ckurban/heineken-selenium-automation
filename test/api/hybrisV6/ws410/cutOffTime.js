const apiClient = require('../apiClient');
const fs = require('fs');
const convert = require('xml-js');
const webServiceUtility = require('../ws410/utility/webserviceUtility');

let path = {"cutOffTime": "test/api/hybrisV6/resources/payload/cutOffTime.xml",};
let options = {compact: true,};

const cutOffTime = {

    emergencyCutOff: () => {

        let url = webServiceUtility.getWebServiceEndpoint();
        let endpoints = cutOffTime.getUnitNameEndpoint();

        const fileRead = fs.readFileSync(path.cutOffTime, {encoding: 'utf-8'});

         let string = convert.xml2json(fileRead, options);
         let json = JSON.parse(string);

         let payload = convert.json2xml(json, options);

        return apiClient.makeRequest('PUT', url + endpoints.cutofftime, payload);
    },


    getUnitNameEndpoint: () => {
        return {"cutofftime": envConfig.url.basestores + envConfig.url.store + envConfig.url.b2bunits+envConfig.url.unitName};
    }

};
module.exports = cutOffTime;