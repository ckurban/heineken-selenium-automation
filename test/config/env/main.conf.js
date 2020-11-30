const browserstack = require('../../../credentials/browserstack');
const request = require('request-promise');
const mailtrap = require('../../api/mailtrap/mailtrap');
const {TagExpressionParser} = require('cucumber-tag-expressions');
const configUtility = require('../../utils/configUtility');
const consent = require("../../api/hybrisV6/ws410/consent");
const dotenv = require('dotenv').config();
const fs = require('fs');
const mailTrapToken = JSON.parse(fs.readFileSync('./credentials/mailtrap.json', 'utf8'));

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
        // './test/features/gdpr.feature',
        // './test/features/registration.feature',
        // './test/features/loginLogout.feature',
        // './test/features/creditLimit.feature',
        // './test/features/resetPassword.feature',
        // './test/features/basket.feature',
        // './test/features/checkout.feature',
        // './test/features/orderTemplate.feature',
        // './test/features/asm.feature',
        // './test/features/getInTouch.feature',
        // './test/features/search.feature',
        // './test/features/bundle.feature',
        // './test/features/salesBlockedUser.feature',
        // './test/features/promotions.feature',
        // './test/features/payments.feature',
        // './test/features/**/*.feature',
    ],
    // Patterns to exclude.
    exclude: [],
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
        // {
        //     browserName: 'chrome',
        //     platform: 'MAC',
        // version: '66.0',
        // maxInstances: '1',
        // },
        // {
        //     browserName: 'chrome',
        //     platform: 'WINDOWS',
        //     version: '66.0',
        //     maxInstances: '1',
        // },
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
    // logLevel: 'silent',
    //
    // Enables colors for log output.
    coloredLogs: true,
    //
    // Saves a screenshot to a given path if a command fails.
    screenshotPath: './test/reports/errorShots/',
    //
    // Set a base URL in order to shorten url command calls. If your url parameter starts
    // with "/", then the base url gets prepended.
    // baseUrl: 'https://qadirect.heineken.co.uk',
    //
    // Default timeout for all waitFor* commands.
    waitforTimeout: 30000,

    //Default interval for all waitForXXX commands.
    waitforInterval: 500,
    //
    // Default timeout in milliseconds for request
    // if Selenium Grid doesn't send response
    connectionRetryTimeout: 20000,
    //
    // Default request retries count
    connectionRetryCount: 10,

    /**
     * The number of times to retry the entire specfile when it fails as a whole
     */
    specFileRetries: 2,

    //
    // Test runner services
    // Services take over a specific job you don't want to take care of. They enhance
    // your test setup with almost no effort. Unlike plugins, they don't add new
    // commands. Instead, they hook themselves up into the test process.

    services: ['screenshots-cleanup'],

    // services: ['selenium-standalone', 'screenshots-cleanup'],

    // services: ['browserstack', 'screenshots-cleanup'],

    cleanScreenshotsFolder: {
        folder: './test/reports/',
        pattern: '/**/*'
    },

    framework: 'cucumber',

    //
    // Test reporter for stdout.
    // The following are supported: dot (default), spec, and xunit
    // see also: http://webdriver.io/guide/testrunner/reporters.html

    reporters: ['allure', 'dot', 'spec'],
    reporterOptions: {
        allure: {
            outputDir: './test/reports/allure-results/',
        },
        browserstack: {
            outputDir: './',
        },
        junit: {
            outputDir: './test/reports/junit/'
        }
    },
    // If you are using Cucumber you need to specify the location of your step definitions.
    cucumberOpts: {
        require: ['./test/step_definitions/**/*.js',],   // <string[]> (file/dir) require files before executing features
        backtrace: true,    // <boolean> show full backtrace for errors
        compiler: [],       // <string[]> ("extension:module") require files with the given EXTENSION after requiring MODULE (repeatable)
        dryRun: false,      // <boolean> invoke formatters without executing steps
        failFast: false,    // <boolean> abort the run on first failure
        format: ['pretty'], // <string[]> (type[:path]) specify the output format, optionally supply PATH to redirect formatter output (repeatable)
        colors: true,       // <boolean> disable colors in formatter output
        snippets: true,    // <boolean> hide step definition snippets for pending steps
        source: false,      // <boolean> hide source uris
        profile: [],        // <string[]> (name) specify the profile to use
        strict: false,      // <boolean> fail if there are any undefined or pending steps
        tagsInTitle: false,  // <boolean> add cucumber tags to feature or scenario name
        timeout: 60000,     // <number> timeout for step definitions
        tagExpression: '@uk and not @defect',
        ignoreUndefinedDefinitions: true, // <boolean> Enable this config to treat undefined definitions as warnings.
    },

    deprecationWarnings: false,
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
    onPrepare: () => { //eslint-disable-line object-shorthand
        require('babel-register')({
            blacklist: [
                'regenerator',
            ],
        });
    },
    // Gets executed before test execution begins. At this point you can access all global
    // variables, such as `browser`. It is the perfect place to define custom commands.
    before: () => { //eslint-disable-line object-shorthand

        const chai = require('chai');
        global.i18n = require('i18n');
        global.helpers = require('../../utils/helpers');
        global.topMenu = require('../../utils/topMenu');
        global.constants = require('../../utils/constants');
        global.expect = chai.expect;
        global.should = chai.should();
        global.scenarioTags = tags;
        global.scenarioTag = tag;
        global.logger = require('winston');

        const tagParser = new TagExpressionParser();

        const cucumberTags = tagParser.parse(browser.options.cucumberOpts.tagExpression);

        if (cucumberTags.evaluate('@uk') || cucumberTags.evaluate('@smoke')) {
            global.userCategory = constants.userCategory.uk;

        } else if (cucumberTags.evaluate('@spb')) {
            global.userCategory  = constants.userCategory.uk;

        } else if (cucumberTags.evaluate('@sk')) {
            global.userCategory = constants.userCategory.sk;

        } else if (cucumberTags.evaluate('@fr')) {
            global.userCategory = constants.userCategory.fr;

        }

        if (userCategory === constants.userCategory.uk) {
            i18n.configure({
                directory: './test/config/locales',
                locales: ['en'],
                fallbacks: {'fr': 'en'},
                defaultLocale: 'en'
            });
            global.envConfig = require('../env/dev/uk/testData.json');
        } else {
            i18n.configure({
                directory: './test/config/locales',
                locales: ['sk', 'en'],
                fallbacks: {'sk': 'en'},
                defaultLocale: 'sk'
            });
            global.envConfig = require('../env/dev/sk/testData.json');
        }

        configUtility.hideGDPRConsent();
    },

    after: async () => {
        let options = {
            method: "DELETE",
            url: envConfig.url.mailtrap + "/inboxes/" + mailTrapToken['inbox_id'] + "/messages",
            headers: {
                "Api-Token": mailTrapToken['api_token'],
                "User-Agent": "Request-Promise"
            }
        };

        for (let messageId of messageIds) {
            options.url = options.url + '/' + messageId;
            await request(options);
            logger.info(' ============ DELETED EMAIL URL : ' + options.url + ' ============');
            options.url = envConfig.url.mailtrap + "/inboxes/" + mailTrapToken['inbox_id'] + "/messages";
        }
        if (tags !== undefined) {
            tags.forEach(tag => {
                if (tag.name === '@includeDelivery') {
                    browser.call(async () => {
                        const delivery = require('../../api/hybrisV6/ws410/delivery.js');
                        await delivery.includeDeliveryCharge();
                    });
                }
            })
        }
    },

    onComplete: async exitCode => {
        const endpoint = 'https://localhost:9002/ws410/rest/cmssites/huk/';
        const fs = require('fs');
        const payload = fs.readFileSync('test/api/hybrisV6/resources/payload/enableConsentGlobally.xml',
            {encoding: 'utf-8'});
        const client = require('request-promise');
        const base64url = require('base64url');
        let encodedBase64URL = base64url('admin'+ ":" + 'nimda');
        let encodedBase64 = base64url.toBase64(encodedBase64URL);
        const options = {
            url: endpoint,
            method: 'PUT',
            headers: {'Authorization': 'Basic ' + encodedBase64,
                'Content-Type': 'text/xml'},
            body: payload,
            json: false,
            rejectUnauthorized: false,
            resolveWithFullResponse: true,
        };
        await client(options);
        console.info(' === Consent Enabled Globally ====');
    }
};
