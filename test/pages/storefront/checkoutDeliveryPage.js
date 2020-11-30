const checkoutDeliveryPage = {

    /**
     * Checkout Delivery page
     */

    pageId:                     {value: '.page-heinekenDeliveryDateCheckoutPage'},
    deliveryType:               {value: '[class="calendar__delivery-type"]'},
    defaultSelectedDate:        {value: '.active'},
    standard:                   {value: 'li.calendar__item.calendar__item--standard'},
    emergency:                  {value: 'li.calendar__item.calendar__item--emergency'},
    offday:                     {value: 'li.calendar__item.calendar__item--off-day'},
    calendar:                     {value: '#command > div.calendar__wrapper ul li ul'},
    nonDelivery:                {value: 'li.calendar__item.calendar__item--non-delivery'},
    popupCloseIcon:             {value: '[class="icon icon--cross"]'},
    continueButton:             {value: '[class="button button--inverse js-delivery-date-submit atm-submitDeliveryDate"]'},

    selectFirstDeliveryDateFromCalendar:  (deliveryType) => {
        let deliveryTypeElements;

        deliveryType = deliveryType.toLowerCase();


            switch (deliveryType) {

                case 'standard':
                    let deliveryDates = helpers.getElementCounts(checkoutDeliveryPage.standard.value);
                    deliveryTypeElements = browser.elements(checkoutDeliveryPage.standard.value);
                    expect(deliveryDates).to.not.equal(0);
                    browser.elementIdClick(deliveryTypeElements.value[0].ELEMENT);
                    break;

                case 'offday':
                    deliveryTypeElements = browser.elements(checkoutDeliveryPage.offday.value);
                    expect(deliveryTypeElements.value.length).to.not.equal(0);
                    browser.elementIdClick(deliveryTypeElements.value[0].ELEMENT);
                    helpers.click(checkoutDeliveryPage.popupCloseIcon.value);
                    break;

                case 'emergency':
                    browser.waitForEnabled(checkoutDeliveryPage.emergency.value);
                    deliveryTypeElements = browser.elements(checkoutDeliveryPage.emergency.value);
                    expect(deliveryTypeElements.value.length).to.not.equal(0);
                    browser.elementIdClick(deliveryTypeElements.value[0].ELEMENT);
                    helpers.click(checkoutDeliveryPage.popupCloseIcon.value);
                    break;

                case 'non':
                    deliveryTypeElements = browser.elements(checkoutDeliveryPage.nonDelivery.value);
                    expect(deliveryTypeElements.value.length).to.not.equal(0);
                    browser.elementIdClick(deliveryTypeElements.value[0].ELEMENT);
                    break;

                default:
                    logger.error(' Required Delivery date NOT found on calendar');
                    break;
            }
    },

    clickContinueButton: () => {
        helpers.click(checkoutDeliveryPage.continueButton.value);
    },

    verifyStandardOnlyDates: (countOfDaysToAppear) => {
        let elementsSize  = helpers.getElementCounts(checkoutDeliveryPage.standard.value);
        expect(elementsSize).to.equal(countOfDaysToAppear);
    },

    verifyFirstDateSelectedDefault: () => {
        let element = browser.isVisible(checkoutDeliveryPage.defaultSelectedDate.value);
        expect(element).to.equal(true);
    },

    verifyNoEmergencyDeliveryDateAvailable: () => {
        let element = browser.isExisting(checkoutDeliveryPage.emergency.value);
        expect(element).to.equal(false);
    },

    verifyNoOffdayDeliveryDateAvailable: () => {
        let element = browser.isExisting(checkoutDeliveryPage.offday.value);
        expect(element).to.equal(false);
    },

    verifyNonDeliveryDateAvailable: () => {
        let element = browser.isExisting(checkoutDeliveryPage.nonDelivery.value);
        expect(element).to.equal(false);
    },

    verifyOffDayDeliveryPrice: () => {
        browser.waitForVisible(checkoutDeliveryPage.calendar.value);
        let offDays = browser.elements(checkoutDeliveryPage.offday.value);
        let offDaysText = browser.elementIdText(offDays.value[0].ELEMENT).value;
        expect(offDaysText).includes('FREE')
    },

    verifySameDayDeliveryPrice: () => {
        browser.waitForEnabled(checkoutDeliveryPage.emergency.value);
        let emergencyDays = browser.elements(checkoutDeliveryPage.emergency.value);
        let emergencyDaysText = browser.elementIdText(emergencyDays.value[0].ELEMENT).value;
        expect(emergencyDaysText).includes('FREE')
    },

    verifyDeliveryDayIsDisabled: (deliveryType) => {
        let selector;
        switch (deliveryType) {
            case 'standard':
                selector = checkoutDeliveryPage.standard.value;
                break;
            case 'emergency':
                selector = checkoutDeliveryPage.emergency.value;
                break;
        }
        browser.waitForVisible(selector);
        const elements = browser.elements(selector);
        checkoutDeliveryPage.retrieveClassNamesAndAssertMatch(elements, 'disabled','disabled');
    },

    verifyDeliveryDayIsEnabled: () => {
        browser.waitForVisible(checkoutDeliveryPage.standard.value);
        const elements = browser.elements(checkoutDeliveryPage.standard.value);
        checkoutDeliveryPage.retrieveClassNamesAndAssertMatch(elements, 'disabled', undefined);
    },

    retrieveClassNamesAndAssertMatch: (elements, searchString, expectedResult) => {
        elements.value.forEach(el => {
            const classAttributeArray = el.$('.calendar__day-name').getAttribute('class').split(' ');
            const classNameValue = classAttributeArray.filter(value => {
                return value.includes(searchString);
            });
            expect(classNameValue[0]).to.equal(expectedResult);
        })
    }
};

module.exports = checkoutDeliveryPage;
