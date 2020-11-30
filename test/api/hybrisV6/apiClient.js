const client = require('request-promise');
const xml2Json = require('xml2json');

const apiClient = {

    makeRequest: (method, url, contentType = 'application/xml', body = null) => {
        const options = {
            url: url,
            headers: {
                'Authorization': 'Basic YWRtaW46bmltZGE=',
                'Content-Type': contentType
            },
            method: method,
            body: body,
            json: false,
            time: true,
            rejectUnauthorized: false,
            resolveWithFullResponse: true,
        };

        logger.info(' === REQUEST BEGIN ==== \n', options);
        logger.info(' === REQUEST END ====== \n');

        return client(options)
            .then(response => {
                try {
                    return JSON.parse(xml2Json.toJson(response.body));
                } catch (e) {
                    logger.error("JSON PARSE error:", e);
                }
            })
            .catch(error => {
               logger.error("REQUEST ERROR: " + error['message']);
            });
    },
};

module.exports = apiClient;