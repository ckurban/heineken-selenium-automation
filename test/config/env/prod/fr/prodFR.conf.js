const hacPage = require('../../../../pages/backend/hacPage');
const user = null;
const i18n = require('i18n');

let tags, tag;

exports.config = {

    // =======================
    // Docker Environment
    // =======================
    //Uncomment these variables to overide the default selenium host if you are using
    //docker to run selenium.  Leave this alone if you are using selenium-standalone from
    //your node modules or from a different location on your local machine.
    //
    // host: '192.168.99.100',
    // port: '4444',
    //
    // ==================
    // Specify Test Files
    // ==================
    // Define which test specs should run. The pattern is relative to the directory
    // from which `wdio` was called. Notice that, if you are calling `wdio` from an
    // NPM script (see https://docs.npmjs.com/cli/run-script) then the current working
    // directory is where your package.json resides, so `wdio` will be called from there.
    //
    specs: [
        // './test/features/basket.feature',
        // './test/features/checkout.feature',
        './test/features/loginLogout.feature',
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
        // './test/features/**/*.feature',
    ],
    // Patterns to exclude.
    exclude: [

    ],
    //
    // ============
    // Capabilities
    // ============
    // Define your capabilities here. WebdriverIO can run multiple capabilities at the same
    // time. Depending on the number of capabilities, WebdriverIO launches several test
    // sessions. Within your capabilities you can overwrite the spec and exclude options in
    // order to group specific specs to a specific capability.
    //
    // First, you can define how many instances should be started at the same time. Let's
    // say you have 3 different capabilities (Chrome, Firefox, and Safari) and you have
    // set maxInstances to 1; wdio will spawn 3 processes. Therefore, if you have 10 spec
    // files and you set maxInstances to 10, all spec files will get tested at the same time
    // and 30 processes will get spawned. The property handles how many capabilities
    // from the same test should run tests.
    //
    capabilities: [
        {
            'browserName': 'Chrome',
            'browser_version': '70.0',
            'os': 'Windows',
            'os_version' : '10',
            maxInstances: '1',
        },

    ],
    //
    // ===================
    // Test Configurations
    // ===================
    // Define all options that are relevant for the WebdriverIO instance here
    //
    // By default WebdriverIO commands are executed in a synchronous way using
    // the wdio-sync package. If you still want to run your tests in an async way
    // e.g. using promises you can set the sync option to false.
    sync: true,
    //
    // Level of logging verbosity: silent | verbose | command | data | result | error
    // logLevel: 'verbose',
    logLevel: 'silent',
    //
    // Enables colors for log output.
    coloredLogs: true,
    //
    // Saves a screenshot to a given path if a command fails.
    screenshotPath: './test/reports/errorShots/',
    //
    // Set a base URL in order to shorten url command calls. If your url parameter starts
    // with "/", then the base url gets prepended.
    baseUrl: 'https://devdirect.heineken.co.uk',
    //
    // Default timeout for all waitFor* commands.
    waitforTimeout: 30000,

    //Default interval for all waitForXXX commands.
    waitforInterval: 500,
    //
    // Default timeout in milliseconds for request
    // if Selenium Grid doesn't send response
    connectionRetryTimeout: 40000,
    //
    // Default request retries count
    connectionRetryCount: 10,

    // Test runner services
    // Services take over a specific job you don't want to take care of. They enhance
    // your test setup with almost no effort. Unlike plugins, they don't add new
    // commands. Instead, they hook themselves up into the test process.
    services: ['selenium-standalone'],

    //
    // Framework you want to run your specs with.
    // The following are supported: Mocha, Jasmine, and Cucumber
    // see also: http://webdriver.io/guide/testrunner/frameworks.html
    //
    // Make sure you have the wdio adapter package for the specific framework installed
    // before running any tests.
    framework: 'cucumber',
    //
    // Test reporter for stdout.
    // The following are supported: dot (default), spec, and xunit
    // see also: http://webdriver.io/guide/testrunner/reporters.html
    reporters: ['spec'],
    reporterOptions: {
        // allure: {
        // outputDir: './test/reports/allure-results/',
        // },
        // junit: {
        //     outputDir: './test/reports/junit/'
        // }
    },
    // If you are using Cucumber you need to specify the location of your step definitions.
    cucumberOpts: {
        require: ['./test/step_definitions/'],   // <string[]> (file/dir) require files before executing features
        backtrace: true,   // <boolean> show full backtrace for errors
        compiler: [],       // <string[]> ("extension:module") require files with the given EXTENSION after requiring MODULE (repeatable)
        dryRun: false,      // <boolean> invoke formatters without executing steps
        failFast: false,    // <boolean> abort the run on first failure
        format: ['pretty'], // <string[]> (type[:path]) specify the output format, optionally supply PATH to redirect formatter output (repeatable)
        colors: true,       // <boolean> disable colors in formatter output
        snippets: false,     // <boolean> hide step definition snippets for pending steps
        source: false,       // <boolean> hide source uris
        profile: [],        // <string[]> (name) specify the profile to use
        strict: false,      // <boolean> fail if there are any undefined or pending steps
        // tags: ['@core', '@dev'],
        tags: ['@login'],
        // ['@only', '@isolate'], // <string[]> (expression) only execute the features or scenarios with tags matching the expression
        timeout: 30000,     // <number> timeout for step definitions
        ignoreUndefinedDefinitions: true, // <boolean> Enable this config to treat undefined definitions as warnings.
    },

    //
    // =====
    // Hooks
    // =====
    // WedriverIO provides several hooks you can use to interfere with the test process in order to enhance
    // it and to build services around it. You can either apply a single function or an array of
    // methods to it. If one of them returns with a promise, WebdriverIO will wait until that promise got
    // resolved to continue.
    //
    // Gets executed once before all workers get launched.
    onPrepare: function () { //eslint-disable-line object-shorthand
        require('babel-register')({
            blacklist: [
                'regenerator',
            ],
        });
    },
    // Gets executed before test execution begins. At this point you can access all global
    // variables, such as `browser`. It is the perfect place to define custom commands.
    before: function () { //eslint-disable-line object-shorthand

        i18n.configure({
            directory: './test/config/locales',
            locales: ['fr', 'en'],
            fallbacks: {'fr': 'en'},
            defaultLocale: 'fr'
        });

        const chai = require('chai'); //eslint-disable-line no-var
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


    },

};
