const main = require('../../main.conf');
const merge = require('deepmerge');
const browserstack = require('../../../../../credentials/browserstack');
const user = null;
const i18n = require('i18n');

let tags, tag;

exports.config = merge(main.config, {

    specs: [
        // './test/features/basket.feature',
        // './test/features/checkout.feature',
        // './test/features/loginLogout.feature',
        // './test/features/orderTemplate.feature',
        // './test/features/registration.feature',
        // './test/features/resetPassword.feature',
        // './test/features/asm.feature',
        // './test/features/bundle.feature',
        // './test/features/creditLimit.feature',
        // './test/features/getInTouch.feature',
        // './test/features/search.feature',
        // './test/features/salesBlockedUser.feature',
        // './test/features/promotions.feature',
        // './test/features/promotions.feature',
        // './test/features/payments.feature',
        './test/features/**/*.feature',
    ],

    capabilities: [
        {
            'browserName': 'Chrome',
            'browser_version': '69.0',
            'os': 'Windows',
            'os_version' : '10',
            maxInstances: 8,
            // chromeOptions: {
            //     args: ['--headless', '--disable-gpu', '--window-size=1600,1200']
            // },
            'resolution': '1920x1080',
            'browserstack.debug': true,
            'browserstack.local': true,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': "60",
        },
    ],

    logLevel: 'silent',
    baseUrl: 'https://devdirect.heineken.co.uk',
    // services: ['selenium-standalone'],

    services: ['browserstack', 'screenshots-cleanup'],
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,

    cucumberOpts: {
        tagExpression: '@fr and not @defect ',
    },

    // Code to start browserstack local before start of test
    onPrepare: function (config, capabilities) {
        console.log("Connecting BrowserStack Local...");
        return new Promise(function (resolve, reject) {
            exports.bs_local = new browserstack.Local();
            exports.bs_local.start({
                'key': exports.config.key,
                'force': 'true',
                'localIdentifier': localIdentifier
            }, function (error) {
                if (error) return reject(error);
                console.log('Connected. Now testing...');

                resolve();
            });
        });
    },

    before: function () {

        i18n.configure({
            directory: './test/config/locales',
            locales: ['en', 'fr'],
            fallbacks: {'fr': 'en'},
            defaultLocale: 'fr'
        });

        const chai = require('chai');
        const helpers = require('../../../../utils/helpers');
        const topMenu = require('../../../../utils/topMenu');
        global.constants = require('../../../../utils/constants');
        global.envConfig = require('./testData');
        global.expect = chai.expect;
        global.should = chai.should();
        global.helpers = helpers;
        global.topMenu = topMenu;
        global.userCategory = user;
        global.scenarioTags = tags;
        global.scenarioTag = tag;
        global.logger = require('winston');
        global.i18n = i18n;
        browser.windowHandleMaximize();
    },

    beforeScenario: function (scenario) {

        tags = scenario.getTags();

        tags.forEach(function (scenarioTagItem) {

            switch (scenarioTagItem.getName()) {
                case '@spb':
                    logger.info('===== SPB JOURNEY  ======');
                    userCategory = constants.userCategory.spb;
                    break;

                case '@fr':
                    // logger.info('============ SCENARIO : ' + scenario.getName() + ' ============');
                    userCategory = constants.userCategory.fr;
                    break;
            }
        });
    }

});
