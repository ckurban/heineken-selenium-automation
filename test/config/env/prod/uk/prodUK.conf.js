const main = require('../../main.conf');
const merge = require('deepmerge');
const browserstackKeys = require('../../../../../credentials/browserstack');
const browserstack = require('browserstack-local');
const user = null;
const request = require('request-promise');
const mailtrap = require('../../../../api/mailtrap/mailtrap');
const i18n = require('i18n');
const localIdentifier = `${Math.round(Math.random() * 100)}_${Date.now()}`;


let tags, tag;

exports.config = merge(main.config, {

    specs: [
        './test/features/gdpr.feature',
        './test/features/loginLogout.feature',
        './test/features/basket.feature',
        './test/features/orderTemplate.feature',
        './test/features/asm.feature',
        './test/features/bundle.feature',
        './test/features/getInTouch.feature',
        './test/features/search.feature',


        // './test/features/creditLimit.feature',
        // './test/features/checkout.feature',

        // './test/features/registration.feature',

        // './test/features/resetPassword.feature',
        // './test/features/salesBlockedUser.feature',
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
            maxInstances: 2,
            chromeOptions: {
                args: ['--headless', '--disable-gpu', '--window-size=1600,1200']
            },
        },
    ],

    // bail:1,

    logLevel: 'silent',
    baseUrl: 'https://azdirect.heineken.co.uk/huk/en/GBP/',

    services: ['selenium-standalone', 'screenshots-cleanup'],

    cucumberOpts: {
        tagExpression: '@uk and not @defect',
    },

    before: function () {

        const chai = require('chai');

        i18n.configure({
            directory: './test/config/locales',
            locales: ['uk', 'en'],
            fallbacks: {'uk': 'en'},
            defaultLocale: 'uk'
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
    }
});
