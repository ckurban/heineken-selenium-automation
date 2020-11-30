const apiClient = require('../hybrisV6/apiClient.js');
const fs = require('fs');
const webServiceUtility = require('../hybrisV6/ws410/utility/webserviceUtility');
const orderHistoryXml = 'test/api/sapIntegration/resources/orderHistory.xml';
const orderHistoryWithMultipleLines = 'test/api/sapIntegration/resources/orderHistoryWithMultipleLines.xml';
const orderHistoryZeroPrices = 'test/api/sapIntegration/resources/orderHistoryZeroPrices.xml';
const orderHistoryDeliveryType = 'test/api/sapIntegration/resources/orderHistoryDeliveryType.xml';
const convert = require('xml-js');
const orderUtility = require('../../utils/orderUtility');
const Constants = require("./integrationTestConstants");
const url = webServiceUtility.retrieveBaseUrlWithoutEndpoints() + Constants.ENDPOINT + Constants.ORDER_HISTORY;

const orderHistory = {

    sendOrderHistoryRejectionStatus: () => {
        const file = fs.readFileSync(orderHistoryXml, {encoding: 'utf-8'});
        const payload = orderHistory.constructPayload(file);
        return orderHistory.makeRequest(payload);
    },

    submitOrderHistoryWithNewItem: () => {
        const file = fs.readFileSync(orderHistoryWithMultipleLines, {encoding: 'utf-8'});
        const payload = orderHistory.constructPayload(file);
        return orderHistory.makeRequest(payload);
    },

    submitOrderHistoryForOnlineAmendedOrder: (products) => {
        let payload = null;
        // if only returning a single item from SAP with rejection status, else return multiple
        if (products['product 2'] === undefined) {
            orderHistory.sendOrderHistoryRejectionStatus()
        } else {
            const file = fs.readFileSync(orderHistoryWithMultipleLines, {encoding: 'utf-8'});
            payload = orderHistory.constructPayloadForOnlineAmendedOrder(file, products);
            return orderHistory.makeRequest(payload);
        }
    },

    submitOrderHistoryWithZeroPrices: () => {
        const file = fs.readFileSync(orderHistoryZeroPrices, {encoding: 'utf-8'});
        const payload = orderHistory.constructPayload(file);
        return orderHistory.makeRequest(payload);
    },

    submitOrderHistoryWithDifferentDeliveryType: () => {
        const file = fs.readFileSync(orderHistoryDeliveryType, {encoding: 'utf-8'});
        const payload = orderHistory.constructPayload(file);
        return orderHistory.makeRequest(payload);
    },

    constructPayload: (file) => {
        let json = JSON.parse(convert.xml2json(file, {compact: true}));
        json['ns0:MT_OrderHistory']['order']['header']['orderNumber'] = orderUtility.orderNumber;
        json['ns0:MT_OrderHistory']['order']['header']['hybrisReferenceNumber'] = orderUtility.orderNumber;
        return convert.json2xml(json, {compact: true});
    },

    constructPayloadForOnlineAmendedOrder: (file, product) => {
        let json = JSON.parse(convert.xml2json(file, {compact: true}));
        json['ns0:MT_OrderHistory']['order']['header']['orderNumber'] = orderUtility.orderNumber;
        json['ns0:MT_OrderHistory']['order']['header']['hybrisReferenceNumber'] = orderUtility.orderNumber;
        json['ns0:MT_OrderHistory']['order']['items']['item'][0]['material'] = product['product 1'];
        json['ns0:MT_OrderHistory']['order']['items']['item'][0]['freeOfChargeFlag'] = false;
        json['ns0:MT_OrderHistory']['order']['items']['item'][1]['material'] = product['product 2'];
        return convert.json2xml(json, {compact: true});
    },

    makeRequest(payload) {
        return apiClient.makeRequest('POST', url, 'application/xml', payload);
    },
};

module.exports = orderHistory;
