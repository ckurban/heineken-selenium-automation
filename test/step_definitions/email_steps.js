const {Given, When, Then} = require('cucumber');
const mailtrap = require('../api/mailtrap/mailtrap');
const orderUtility = require('../utils/orderUtility');

Then(/^I can confirm an email has been received$/, async () => {
    await mailtrap.verifyEmailReceivedWithCorrect(orderUtility.orderNumber);
});

Then(/^an email will be received for (.*) status$/, async (subject) => {
    await mailtrap.verifyEmailReceivedWithCorrect(subject);
});

Then(/^an email is received by the customer informing them of the amend deadline$/, async () => {
    await mailtrap.verifyAmendOrderDeadlineEmailReceived();
});