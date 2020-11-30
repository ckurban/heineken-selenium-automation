const main = require('../../main.conf');
const merge = require('deepmerge');
const browserstack = require('browserstack-local');
const localIdentifier = `${Math.round(Math.random() * 100)}_${Date.now()}`;
const moment = require('moment');

exports.config = merge(main.config, {

    suites: {
        group1: [
            './test/features/asm.feature',
            './test/features/deliveryPage.feature',
            './test/features/search.feature',
            './test/features/productCategory.feature',
            './test/features/orderReview.feature',
            './test/features/outOfStock.feature',
        ],
        group2: [
            './test/features/pricing/pricing1.feature',
            './test/features/pricing/pricing2.feature',
            './test/features/pricing/pricing3.feature',
            './test/features/pricing/pricing4.feature',
            './test/features/pricing/pricing5.feature',
            './test/features/pricing/pricing6.feature',
            './test/features/pricing/pricing7.feature',
            './test/features/pricing/pricing8.feature',
            './test/features/pricing/pricing9.feature',
        ],
        isolation1: [
            './test/features/basket.feature',
        ],
        isolation2: [
            './test/features/checkout.feature',
        ],
        isolation3: [
            './test/features/registration.feature',
        ]
    },

    capabilities: [
        {
            'browserName': 'Chrome',
            'browser_version': '69.0',
            'os': 'Windows',
            'os_version' : '10',
            maxInstances: 10,
            chromeOptions: {
                args: ['--kiosk']
            },
            'resolution': '2048x1536',
            'browserstack.debug': true,
            'browserstack.local': true,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': "60",
            'project' : 'SK',
            'build' : moment().format('LLLL').toString(),
            'name': 'SK Full Regression'
        },
    ],

    logLevel: 'silent',
    baseUrl: 'https://localhost:9002/hsk/sk/EUR/',


    cucumberOpts: {
        tagExpression: '@sk and not @defect and not @wip',
    },

    // services: ['selenium-standalone', 'screenshots-cleanup'],

    services: ['browserstack', 'screenshots-cleanup'],

    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,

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
});
