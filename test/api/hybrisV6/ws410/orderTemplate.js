const apiClient = require('../apiClient');
const webServiceUtility = require('../ws410/utility/webserviceUtility');

const attributes = {
	"orderTemplateByPKQuery": "ordertemplates?ordertemplates_query={pk} = '",
	"orderTemplateQuery": "ordertemplates/",
	"orderTemplateEntryQuery": "ordertemplateentries?ordertemplateentries_query=",
	"productCodeQuery": "{productcode}='",
	"orderTemplatePKQuery": "'and{ordertemplate}='"
};

let endpoint = null;

const orderTemplate = {
	retrieveOrderTemplatesByPK: (pk) => {
		endpoint = attributes.orderTemplateByPKQuery + pk + "'";
		return apiClient.makeRequest('GET', webServiceUtility.getWebServiceEndpoint() + endpoint);
	},

	retrieveOrderTemplate: (id) => {
		endpoint = attributes.orderTemplateQuery + id;
		return apiClient.makeRequest('GET', webServiceUtility.getWebServiceEndpoint() + endpoint);
	},

	deleteOrderTemplateByID: (id) => {
		endpoint = attributes.orderTemplateQuery + id;
		return apiClient.makeRequest('DELETE', webServiceUtility.getWebServiceEndpoint() + endpoint);
	},

	retrieveOrderTemplateEntry: (product, id) => {
		//use string format
		endpoint = attributes.orderTemplateEntryQuery + attributes.productCodeQuery + product + attributes.orderTemplatePKQuery + id +"'";
		return apiClient.makeRequest('GET', webServiceUtility.getWebServiceEndpoint() + endpoint);
	}
};

module.exports = orderTemplate;