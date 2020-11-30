const main = require('../../main.conf');
const merge = require('deepmerge');
const browserstack = require('browserstack-local');
const moment = require('moment');
const localIdentifier = `${Math.round(Math.random() * 100)}_${Date.now()}`;

exports.config = merge(main.config, {

    specs: [
        './test/features/search.feature',
        './test/features/checkout.feature',
        './test/features/orderTemplate.feature',
    ],

    capabilities: [
        {
            'browserName': 'Chrome',
            'browser_version': '70.0',
            'os': 'Windows',
            'os_version' : '10',
            maxInstances: 1,
            'resolution': '2048x1536',
            chromeOptions: {
                args: ['--kiosk']
            },
            'browserstack.debug': true,
            'browserstack.local': true,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': "60",
            'project' : 'UK',
            'build' : moment().format('LLLL').toString(),
            'name' : 'Smoke'
        },
    ],

    logLevel: 'silent',
    baseUrl: 'https://localhost:9002/huk/en/GBP/',

    cucumberOpts: {
        tagExpression: '@smoke and not @defect ',
    },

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
