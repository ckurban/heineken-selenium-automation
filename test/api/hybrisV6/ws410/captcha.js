const apiClient = require('../apiClient');
const fs = require('fs');
const convert = require('xml-js');
const webServiceUtility = require('../ws410/utility/webserviceUtility');

let path = {"disableCaptcha": "test/api/hybrisV6/resources/payload/disableCaptcha.xml",};
let options = {compact: true,};

const captcha = {
    
    disableCaptcha: () => {

        let uid = 'h';
        let url = webServiceUtility.getWebServiceEndpoint();
        let endpoints = captcha.getCaptchaEndpoint();

        const fileRead = fs.readFileSync(path.disableCaptcha, {encoding: 'utf-8'});

        if (userCategory === constants.userCategory.fr) {
            uid = userCategory;
        } else {
            uid = uid + userCategory;
        }

        let string = convert.xml2json(fileRead, options);
        let json = JSON.parse(string);

        json['basestore']['_attributes']['uid'] = uid;
        json['basestore']['captchaCheckEnabled'] = 'false';

        let payload = convert.json2xml(json, options);
        return apiClient.makeRequest('PUT', url + endpoints.captcha, 'text/xml', payload);
    },

    enableCaptcha: () => {

        let uid = 'h';
        let url = webServiceUtility.getWebServiceEndpoint();
        let endpoints = captcha.getCaptchaEndpoint();

        const fileRead = fs.readFileSync(path.disableCaptcha, {encoding: 'utf-8'});

        if (userCategory === constants.userCategory.fr) {
            uid = userCategory;
        } else {
            uid = uid + userCategory;
        }

        let string = convert.xml2json(fileRead, options);
        let json = JSON.parse(string);

        json['basestore']['_attributes']['uid'] = uid;
        json['basestore']['captchaCheckEnabled'] = 'true';

        let payload = convert.json2xml(json, options);

        return apiClient.makeRequest('PUT', url + endpoints.captcha, 'text/xml', payload);
    },

    getCaptchaEndpoint: () => {
        return {
            "captcha": envConfig.url.basestores + envConfig.url.store
        };
    }

};
module.exports = captcha;