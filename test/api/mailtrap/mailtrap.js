const parser = require('node-html-parser');
const expect = require('chai').expect;
const pollingUtility = require('../../utils/pollingUtility');
const client = require('./mailtrapClient');
const fs = require('fs');
const mailTrapToken = JSON.parse(fs.readFileSync('./credentials/mailtrap.json', 'utf8'));
const orderUtility = require('../../utils/orderUtility');

global.messageIds = [];

const mailtrap = {

    retrieveEmailResponseBodyUsing: async (subjectText) => {
        let url = envConfig.url.mailtrap + '/inboxes/' + mailTrapToken['inbox_id'] +'/messages';
        return browser.call(async () => {
            return await mailtrap.retrieveMessageIdFromLatestEmail(url, subjectText).then(messageId => {
                return client.makeRequest(url += '/' + messageId + '/body.html').then(response => {
                    global.messageIds.push(messageId); // used for after scenario to delete all emails
                    return response;
                });
            });
        });
    },

    retrieveMessageIdFromLatestEmail: async (url, subject) => {
        let emailId = null;
        await pollingUtility.pollUntil(async () => {
            return await client.makeRequest(url).then(emails => {
                return emails.some(email => {
                    if (email.subject.toLowerCase().includes(subject.toLowerCase())) {
                        logger.info("EMAIL FOUND, id: ", email.id);
                        emailId = email.id;
                        return true; // returns true to escape the polling
                    }
                })
            })
        });
        return emailId;
    },

    parseEmailResponseUsing: async (subject, selector) => {
        return await mailtrap.retrieveEmailResponseBodyUsing(subject).then(response => {
            const parsedResp = parser.parse(response);
            return parsedResp.querySelector(selector);
        });
    },

    verifyEmailReceivedWithCorrect: (subjectText) => {
        return mailtrap.parseEmailResponseUsing(subjectText, 'p.text-right.mail-title')
            .then(response => {
                expect(response.text.toLowerCase()).to.includes(subjectText.toLowerCase());
        });
    },

    retrievePasswordResetToken: async (subjectText) => {
        return await mailtrap.parseEmailResponseUsing(subjectText, 'th.small-12.large-12.columns.first.last a')
            .then(response => {
                const token = response.attributes.href.toString();
                return token.substr(token.indexOf('login'), token.length);
        });
    },

    verifyAmendOrderDeadlineEmailReceived: async () => {
        return await mailtrap.retrieveEmailResponseBodyUsing('Order Confirmation ' + orderUtility.orderNumber)
            .then(response => {
                const parsedResp = parser.parse(response);
                expect(parsedResp.querySelectorAll('.has-gap')[7].text).to.includes('2019');
        });
    }

};
module.exports = mailtrap;