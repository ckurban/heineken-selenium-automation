const {Given, When, Then} = require('cucumber');
const orders = require('../api/hybrisV6/ws410/orders');
const b2bUnit = require('../api/hybrisV6/ws410/b2bUnit');
const orderUtility = require('.././utils/orderUtility');
const orderTemplate = require('../api/hybrisV6/ws410/orderTemplate');
const orderTemplateUtility = require('../utils/orderTemplateUtility');
const jsonPath = require('jsonpath');
const deliveryRestriction = require('../api/hybrisV6/ws410/deliveryRestriction');
const pollingUtility = require('../utils/pollingUtility');
const kegLines = require('../api/hybrisV6/ws410/keglines');

Then(/^the emergency (.*) will be added to the (.*) cost$/, (deliveryCost, total) => {
    browser.call(async () => {
        await orders.retrieveOrderTotals(orderUtility.orderNumber).then(orderData => {
            expect(orderData['order']['deliveryCost']).to.equal(deliveryCost);
            expect(orderData['order']['totalPrice']).to.equal(total);
        })
    });
});

Then(/^verify that the order status has changed to (.*)$/, (status) => {
    browser.call(async () => {
        await orders.retrieveOrderStatus(orderUtility.orderNumber).then(order => {
            expect(order.orders.order.status).to.equal(status);
        });
    });
});

Given(/^Hides prices is set to false$/, () => {
    browser.call(async () => {
        await b2bUnit.showPricesForB2bUnit(envConfig.b2bUnit.soldto1);
    });
});

Given(/^Hide prices is set to true$/, () => {
    browser.call(async () => {
        await b2bUnit.hidePricesForB2bUnit()
    });
});

Then(/^The order template has been removed from the database$/, () => {
    browser.call(async () => {
        await orderTemplate.retrieveOrderTemplatesByPK(orderTemplateUtility.templatePK)
            .then(orderTemplates => {
                const jsonTemplates = jsonPath.query(orderTemplates, '$.ordertemplate');
                expect(jsonTemplates.length).to.equal(0);
            });
    });
});

Then(/^The order template is persisted to the database$/, () => {
    browser.call(async () => {
        await orderTemplate.retrieveOrderTemplate(orderTemplateUtility.templateID)
            .then(orderTemplates => {
                const orderTemplateCode = orderTemplates.ordertemplate.code;
                expect(orderTemplateUtility.templateID).to.equal(orderTemplateCode);
                orderTemplateUtility.templatePK = orderTemplates.ordertemplate.pk;
            });
    });
});

Then(/^The product should be persisted as an entry in the order template$/, () => {
    browser.call(async () => {
        await pollingUtility.pollUntil(() => {
            orderTemplate.retrieveOrderTemplateEntry(orderTemplateUtility.addedProduct, orderTemplateUtility.templatePK)
                .then(entries => {
                    const jsonEntries = jsonPath.query(entries, '$.ordertemplateentry');
                    if (jsonEntries.length > 0) {
                        orderTemplateUtility.addedProductTemplateEntryPK = jsonEntries[0]['@pk'];
                        return true;
                    }
                });
        });
    });
});

Then(/^The product's order template entry should be removed from the database$/, () => {
    browser.call(async () => {
        await pollingUtility.pollUntil(() => {
            orderTemplate.retrieveOrderTemplateEntry(orderTemplateUtility.addedProduct, orderTemplateUtility.templatePK)
                .then(entries => {
                    const jsonEntries = jsonPath.query(entries, '$.ordertemplateentry');
                    return expect(jsonEntries.length).to.equal(0);
                });
        });
    });
});

When(/^I disable the product delivery restriction mode$/, () => {
    browser.call(async () => {
        await deliveryRestriction.disableDeliveryRestriction();
    });
});

Given(/^product delivery restriction is enabled$/, () => {
    browser.call(async () => {
        await deliveryRestriction.enableDeliveryRestriction();
    });
});

When(/^the order status has changed to order amended$/, () => {
    browser.call(async () => {
        await orders.changeOrderStatusToAmended();
    });
    browser.refresh();
});

Then(/^the kegline values will persist in the backoffice$/, () => {
    browser.call(async () => {
       await kegLines.retrieveRecentlyCreatedKeglines().then(response => {
           const entries = jsonPath.query(response, '$.emptykeglines');
           expect(entries[0].emptykegline.length).to.equal(8);
       })
    });
});

When(/^the order delivery type will be updated to (.*)$/, (deliveryMode) => {
    browser.call(async () => {
        orders.retrieveOrderDeliveryMode().then(response => {
           expect(response).to.equal(deliveryMode);
        });
    });
});