const main = require('../../main.conf');
const merge = require('deepmerge');
const browserstackKeys = require('../../../../../credentials/browserstack');
const browserstack = require('browserstack-local');
const localIdentifier = `${Math.round(Math.random() * 100)}_${Date.now()}`;
const user = null;
const i18n = require('i18n');
const request = require('request-promise');
const mailtrap = require('../../../../api/mailtrap/mailtrap');

let tags, tag;

exports.config = merge(main.config, {

    specs: [
        // './test/features/performanceTestUsers/checkoutFR1.feature',
        // './test/features/performanceTestUsers/checkoutFR2.feature',
        // './test/features/performanceTestUsers/checkoutFR3.feature',
        // './test/features/performanceTestUsers/checkoutFR4.feature',
        // './test/features/performanceTestUsers/checkoutFR5.feature',
        // './test/features/performanceTestUsers/checkoutFR6.feature',
        // 'test/features/performanceTestUsers/*.feature'
    ],

    suites: {
        group1: [
            './test/features/performanceTestUsers/FR/checkoutFR1.feature',
        ],
        group2: [
            './test/features/performanceTestUsers/FR/checkoutFR2.feature',
        ],
        group3: [
            './test/features/performanceTestUsers/FR/checkoutFR3.feature',
        ],
        group4: [
            './test/features/performanceTestUsers/FR/checkoutFR4.feature',
        ],
        group5: [
            './test/features/performanceTestUsers/FR/checkoutFR5.feature',
        ],
        group6: [
            './test/features/performanceTestUsers/FR/checkoutFR6.feature',
        ],
        group7: [
            './test/features/performanceTestUsers/FR/checkoutFR7.feature',
        ],
        group8: [
            './test/features/performanceTestUsers/FR/checkoutFR8.feature',
        ],
        group9: [
            './test/features/performanceTestUsers/FR/checkoutFR9.feature',
        ],
        group10: [
            './test/features/performanceTestUsers/FR/checkoutFR10.feature',
        ]
    },

    capabilities: [

        {
            'browserName': 'Chrome',
            'browser_version': '70.0',
            'os': 'Windows',
            'os_version': '10',
            maxInstances: 10,
            // chromeOptions: {
            //     args: ['--headless', '--disable-gpu', '--window-size=1600,1200']
            // }
            'resolution': '1600x1200',
            'browserstack.debug': true,
            'browserstack.local': true,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': "60",
        },

    ],

    logLevel: 'silent',

    baseUrl: 'https://accnew.myfranceboissons.fr/fr/hfr/fr/EUR/',

    // services: ['selenium-standalone', 'screenshots-cleanup'],
    services: ['browserstack', 'screenshots-cleanup'],
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,

    framework: 'cucumber',
    deprecationWarnings: false,

    cucumberOpts: {
        tagExpression: '@performanceFr and not @defect ',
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

    // Code to stop browserstack local after end of test
    // after: function (capabilties, specs) {
    //     exports.bs_local.stop(function() {});
    // },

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
        // browser.windowHandleMaximize();


    }

});
