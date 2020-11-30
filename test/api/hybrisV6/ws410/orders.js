const apiClient = require('../apiClient');
const webServiceUtility = require('../ws410/utility/webserviceUtility');
const orderUtility = require('../../../utils/orderUtility');

const attributes = {
    'orders':'orders/',
    'orderQuery': 'orders?orders_query={code}=',
    'price': '&order_attributes=totalPrice,deliveryCost',
    'deliveryMode': '&order_attributes=deliveryMode',
    'status': '&order_attributes=status'
};

let endpoint = null;
const basePath = 'test/api/hybrisV6/resources/payload/';

module.exports = new class orders {

    changeOrderStatusToAmended () {
        const payload = webServiceUtility.readFile(basePath + 'orderStatusAmended.xml');
        const url = this.getWebServiceEndpoint() + attributes.orders + orderUtility.orderNumber;
        return apiClient.makeRequest('PUT', url, 'text/xml', payload);
    }

    retrieveOrderTotals (orderNumber) {
        return this.retrieveOrderData(orderNumber).then(order => {
            const pk = order['order'][0]['@pk'];
            endpoint = endpoint + " AND {pk}=" + pk + attributes.price;
            const url = this.getWebServiceEndpoint() + endpoint;
            return apiClient.makeRequest('GET', url)
        });
    }

    retrieveOrderStatus (orderNumber) {
        return this.retrieveOrderData(orderNumber).then(order => {
            const pk = order.orders.order.pk;
            endpoint = endpoint + " AND {pk}=" + pk + attributes.status;
            return apiClient.makeRequest('GET', this.getWebServiceEndpoint() + endpoint)
        });
    }

    retrieveOrderData (orderNumber) {
        endpoint = attributes.orderQuery + orderNumber;
        return apiClient.makeRequest('GET',this.getWebServiceEndpoint() + endpoint);
    }

    retrieveOrderDeliveryMode () {
        endpoint = attributes.orders + orderUtility.orderNumber;
        return apiClient.makeRequest('GET', this.getWebServiceEndpoint() + endpoint).then(response => {
           return response.order.deliveryMode.code;
        });
    }

    getWebServiceEndpoint () {
        return webServiceUtility.retrieveBaseUrlWithoutEndpoints() + envConfig.url.webservicesEndpoint;
    }

    deletePreviouslyPlacedOrder () {
        endpoint = attributes.orders + orderUtility.orderNumber;
        return apiClient.makeRequest('DELETE', webServiceUtility.getWebServiceEndpoint() + endpoint);
    }
};