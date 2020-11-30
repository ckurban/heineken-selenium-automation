const apiClient = require('../apiClient');
const webServiceUtility = require('../ws410/utility/webserviceUtility');
const customerUtility = require('../../../utils/customerUtility');
const attributes = {
    'customers': 'b2bcustomers/',
    'cartsQuery': "carts?carts_query={user} = ",
    'carts': 'carts/',
    'entries': '/cartentries/'
};

let endpoint = null;

const cart = {

    deleteB2bCustomersCart: async () => {
        const code = await cart.retrieveCartCodeByB2BCustomerPK();
        if (code !== null) {
            return apiClient.makeRequest('DELETE', webServiceUtility.getWebServiceEndpoint() + attributes.carts + code);
        } else {
            return logger.info('CART DOES NOT EXIST FOR B2B CUSTOMER: ', customerUtility.customer);
        }
    },

    retrieveCartCodeByB2BCustomerPK: async () => {
        const b2bCustomersPk = await cart.retrieveB2BCustomerPK();
        endpoint = attributes.cartsQuery + b2bCustomersPk;
        return apiClient.makeRequest('GET', webServiceUtility.getWebServiceEndpoint() + endpoint)
            .then(cart => {
                if (cart['carts']['cart'] !== undefined) {
                    return cart['carts']['cart']['code'];
                } else {
                    return null;
                }
            })
    },

    retrieveB2BCustomerPK: () => {
        endpoint = attributes.customers + customerUtility.customer;
        return apiClient.makeRequest('GET', webServiceUtility.getWebServiceEndpoint() + endpoint)
            .then(customer => {
                return customer.b2bcustomer.pk;
            })
    }
};

module.exports = cart;