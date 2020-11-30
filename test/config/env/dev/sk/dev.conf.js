const main = require('../../main.conf');
const merge = require('deepmerge');
const user = null;
const i18n = require('i18n');
const configUtility = require("../../../../utils/configUtility");
let tags, tag;

exports.config = merge(main.config, {

    specs: [
        './test/features/basket.feature',
        './test/features/checkout.feature',
        './test/features/loginLogout.feature',
        './test/features/orderTemplate.feature',
        './test/features/registration.feature',
        './test/features/resetPassword.feature',
        './test/features/asm.feature',
        './test/features/creditLimit.feature',
        './test/features/getInTouch.feature',
        './test/features/search.feature',
        './test/features/salesBlockedUser.feature',
        './test/features/productCategory.feature',
        './test/features/navigation.feature',
        './test/features/pricing.feature',
        './test/features/bundle.feature',
        './test/features/promotions.feature',
        './test/features/gdpr.feature',
        './test/features/payments.feature',
        './test/features/deliveryPage.feature',
        './test/features/orderReview.feature',
        './test/features/productDetail.feature',
        './test/features/outOfStock.feature',
        './test/features/userDocuments.feature',
        // './test/features/**/*.feature',
    ],

    capabilities: [
        {
            'browserName': 'Chrome',
            'browser_version': '70.0',
            'os': 'Windows',
            'os_version' : '10',
            'resolution': '2048x1536',
            maxInstances: 1,
            chromeOptions: {
                args: ['--kiosk']
                // args: ['--headless', '--disable-gpu', '--kiosk']
            },
        },
    ],

    logLevel: 'silent',
    baseUrl: 'https://localhost:9002/hsk/sk/EUR/',

    services: ['selenium-standalone'],

    cucumberOpts: {
        tagExpression: '@sk and not @defect and not @wip',
    },

    before: function () {

        const chai = require('chai');

        i18n.configure({
            directory: './test/config/locales',
            locales: ['sk', 'en'],
            fallbacks: {'sk': 'en'},
            defaultLocale: 'sk'
        });

        global.constants = require('../../../../utils/constants');
        global.envConfig = require('./testData');
        global.locale = require('../../../locales/sk.json');
        global.expect = chai.expect;
        global.should = chai.should();
        global.helpers = require('../../../../utils/helpers');
        global.topMenu = require('../../../../utils/topMenu');
        global.i18n = i18n;
        global.userCategory = constants.userCategory.sk;
        global.scenarioTags = tags;
        global.scenarioTag = tag;
        global.logger = require('winston');
        configUtility.hideGDPRConsent();
    }
});
