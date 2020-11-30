const apiClient = require('../apiClient');
const webServiceUtility = require('../ws410/utility/webserviceUtility');

const attributes = {
    'registration': 'heinekenregistrations/',
    'registrationQuery': "heinekenregistrations?heinekenregistrations_query={email} = '",
};

let endpoint = null;

const registration = {

    retrieveHeinekenRegistrationRequest: (email) => {
        return registration.receiveRegistrationRequestPK(email).then(pk => {
            endpoint = webServiceUtility.getWebServiceEndpoint() + attributes.registration + pk;
            return apiClient.makeRequest('GET', endpoint);
        });
    },

    receiveRegistrationRequestPK: (email) => {
        endpoint = attributes.registrationQuery + email + "'";
        return apiClient.makeRequest('GET', webServiceUtility.getWebServiceEndpoint() + endpoint).then(resp => {
            return resp.heinekenregistrations.heinekenregistration.pk;
        });
    }
};

module.exports = registration;