const request = require('request-promise');
const fs = require('fs');
const mailTrapToken = JSON.parse(fs.readFileSync('./credentials/mailtrap.json', 'utf8'));

const mailtrapClient = {

    makeRequest: (url) => {
        let options = {
            method: "GET",
            url: url,
            headers: {
                "Api-Token": mailTrapToken['api_token'],
                "User-Agent": "Request-Promise"
            },
            json: true,
            resolveWithFullResponse: true
        };

        logger.info(' === REQUEST BEGIN ==== \n', options);
        logger.info(' === REQUEST END ====== \n');

        return request(options).then(response => {
            return response.body
        }).catch(error => {
            logger.error("email not found, status: " + error.statusCode);
        });
    },

};

module.exports = mailtrapClient;