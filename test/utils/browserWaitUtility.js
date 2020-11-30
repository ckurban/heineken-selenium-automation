module.exports = new class BrowserWaitUtility {

    waitUntilDOMCompletelyLoaded() {
        browser.waitUntil(() => {
            return browser.execute(() => {
                return document.readyState === 'complete';
            }).value;
        }, envConfig.defaultWaitUntilTimeout, 'PAGE NEVER LOADED COMPLETELY.', envConfig.defaultPollingTime);
    }
};