const main = require('../../main.conf');
const merge = require('deepmerge');
const i18n = require('i18n');


let tags, tag;

exports.config = merge(main.config, {

    specs: [
        './test/features/basket.feature',
        './test/features/loginLogout.feature',
        './test/features/orderTemplate.feature',
        './test/features/asm.feature',
        './test/features/search.feature',
        './test/features/productCategory.feature',
        './test/features/navigation.feature',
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

    logLevel: 'silent',
    baseUrl: 'https://accpartner.heineken.sk/hsk/sk/EUR/',

    services: ['selenium-standalone'],

    cucumberOpts: {
        tagExpression: '@sk and not @defect',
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
    }
});
