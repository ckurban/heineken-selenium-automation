const client = require('../hybrisV6/apiClient.js');
const fs = require('fs');
const webServiceUtility = require('../hybrisV6/ws410/utility/webserviceUtility');
const orderSubmitResponse = 'test/api/sapIntegration/resources/orderSubmitResponse.xml';
const convert = require('xml-js');
const orderUtility = require('../../utils/orderUtility');
const Constants = require("./integrationTestConstants");
const orders = require('../../api/hybrisV6/ws410/orders');

let options = {compact: true,};

const orderSubmit = {

    sendOrderSubmitResponse: () => {
        let url = webServiceUtility.retrieveBaseUrlWithoutEndpoints() + Constants.ENDPOINT + Constants.ORDER_SUBMIT_RESPONSE;
        const payload = fs.readFileSync(orderSubmitResponse, {encoding: 'utf-8'});
        let json = JSON.parse(convert.xml2json(payload, options));

        json['ns0:MT_OrderSubmit_Resp']['header']['orderNumber'] = orderUtility.orderNumber;
        json['ns0:MT_OrderSubmit_Resp']['header']['hybrisReferenceNumber'] = orderUtility.orderNumber;

        let xmlPayload = convert.json2xml(json, options);
        return client.makeRequest('POST', url, 'application/xml', xmlPayload);
    },

    verifyOrderStatusHasChangedToCompleted: () => {
        return orders.retrieveOrderStatus(orderUtility.orderNumber).then(order => {
            if (order.orders.order.status === 'COMPLETED') {
                return true;
            }
        })
    }
};

module.exports = orderSubmit;