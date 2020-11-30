const apiClient = require('../apiClient');
const webServiceUtility = require('../ws410/utility/webserviceUtility');

const cronjobXmlFilePath = 'test/api/hybrisV6/resources/payload/cronjob.xml';

const cronJobs = {

    runCronjob: (cronjobName) => {
        let url = webServiceUtility.getWebServiceEndpoint();
        const endpoint = "cronjobs/" + cronjobName + "?cmd=StartCronJobCommand&synchronous=true";
        const payload = webServiceUtility.constructCronjobPayload(cronjobXmlFilePath, cronjobName);
        return apiClient.makeRequest('PUT', url + endpoint, 'text/xml', payload);
    },
};

module.exports = cronJobs;