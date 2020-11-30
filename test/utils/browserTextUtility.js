module.exports = new class BrowserTextUtility {

    getText(selector) {
        browser.waitUntil(function () {
                return browser.isVisible(selector) === true;
            }, envConfig.defaultWaitUntilTimeout,
            'Could not find element after: ' + envConfig.defaultWaitUntilTimeout,
            envConfig.defaultPollingTime);

        return browser.getText(selector);
    }

    getTextViaHTML(selector) {
        browser.waitForExist(selector, envConfig.defaultWaitUntilTimeout);
        return browser.getHTML(selector, false);
    }

    getElementTextFromListOfElements(selector, itemIndex) {
        let elements, element;
        browser.waitUntil(function () {
            return (browser.elements(selector).value).length !== 0
        });
        elements = browser.elements(selector);
        element = elements.value[itemIndex];
        return browser.elementIdText(element.ELEMENT).value;
    }

};