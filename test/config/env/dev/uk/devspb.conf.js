const main = require('../../main.conf');
const merge = require('deepmerge');
const localIdentifier = `${Math.round(Math.random() * 100)}_${Date.now()}`;
const browserstack = require('browserstack-local');
const moment = require('moment');

exports.config = merge(main.config, {

    specs: [
        './test/features/registration.feature',
        './test/features/checkout.feature',
    ],

    capabilities: [
        {
            'browserName': 'Chrome',
            'browser_version': '70.0',
            'os': 'Windows',
            'os_version' : '10',
            maxInstances: 2,
            'resolution': '1920x1080',
            'browserstack.debug': true,
            'browserstack.local': true,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': "60",
            'project' : 'UK',
            'build' : moment().format('LLLL').toString(),
            'name': 'Multi-threaded Full Regression'
        },
    ],

    logLevel: 'silent',
    baseUrl: 'https://localhost:9002/spb/en/GBP/',

    cucumberOpts: {
        tagExpression: '@spb and not @defect ',
    },

    services: ['browserstack', 'screenshots-cleanup'],

    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,

    // Code to start browserstack local before start of test
    onPrepare: function (config, capabilities) {
        console.info("Connecting BrowserStack Local...");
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
});
