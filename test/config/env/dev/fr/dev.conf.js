const main = require('../../main.conf');
const merge = require('deepmerge');
const browserstack = require('../../../../../credentials/browserstack');
const user = null;
const i18n = require('i18n');
const request = require('request-promise');
const mailtrap = require('../../../../api/mailtrap/mailtrap');

let tags, tag;

exports.config = merge(main.config, {

    specs: [
        './test/features/registration.feature',
        './test/features/loginLogout.feature',
        './test/features/orderTemplate.feature',
        './test/features/accountSummary.feature',
        './test/features/getInTouch.feature',
        './test/features/basket.feature',
        './test/features/search.feature',
        './test/features/marketplacePricing.feature',
        './test/features/checkout.feature',
        './test/features/salesBlockedUser.feature',

        // './test/features/gdpr.feature',
        // './test/features/resetPassword.feature',
        // './test/features/asm.feature',
        // './test/features/bundle.feature',
        // './test/features/creditLimit.feature',
        // './test/features/promotions.feature',
        // './test/features/payments.feature',
        // './test/features/**/*.feature',
    ],

    capabilities: [

        {
            'browserName': 'Chrome',
            'browser_version': '70.0',
            'os': 'Windows',
            'os_version' : '10',
            maxInstances: '1',
        },

    ],

    logLevel: 'silent',

    baseUrl: 'https://devblue-fr.heineken.co.uk/fr/hfr/fr/EUR/',

    // services: ['selenium-standalone', 'screenshots-cleanup'],

    services: ['browserstack', 'screenshots-cleanup'],
    user: browserstack.users.ck.BROWSERSTACK_USERNAME,
    key: browserstack.users.ck.BROWSERSTACK_ACCESS_KEY,
    browserstackLocal: true,
    browserstackDebug: true,
    browserstackNetworkLogs: true,

    framework: 'cucumber',

    cucumberOpts: {

        tags: ['@fr', '~@defect', '~@WIP'],

    },

    before: function () {

        i18n.configure({
            directory: './test/config/locales',
            locales: ['fr', 'en'],
            fallbacks: {'fr': 'en'},
            defaultLocale: 'fr'
        });

        const chai = require('chai');
        const helpers = require('../../../../utils/helpers');
        const topMenu = require('../../../../utils/topMenu');
        global.envConfig = require('./testData');
        global.constants = require('../../../../utils/constants');
        global.expect = chai.expect;
        global.should = chai.should();
        global.helpers = helpers;
        global.topMenu = topMenu;
        global.userCategory = user;
        global.scenarioTags = tags;
        global.scenarioTag = tag;
        global.logger = require('winston');
        global.i18n = i18n;

        browser.setViewportSize({width: 1200, height: 1057})

    }

});
