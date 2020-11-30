const loginPage = require('../pages/storefront/loginPage');
const loginPageFR = require('../pages/storefront/fr/loginPageFR');
const cartPage = require('../pages/storefront/cartPage');
const registrationPage = require('../pages/storefront/registrationPage');
const checkoutDeliveryPage = require('../pages/storefront/checkoutDeliveryPage');
const orderTemplateOverviewPage = require('../pages/storefront/orderTemplateOverviewPage');
const promotionsOverviewPage = require('../pages/storefront/promotionsOverviewPage');
const uuid = require('uuid/v1');
let url, element, productCode, productInputField, name,
	decrementProduct, incrementProduct, buttonAddToBasket, orderReferenceNumber, currency, productQuantity;
const browserTextUtility = require('../utils/browserTextUtility');
const customerUtility = require('../utils/customerUtility');

module.exports = {

	product:                                      {value : '[id="product-entry-'},
	topBasketIcon:                                {value : '[class="counter-bubble__icon icon icon--cart"]'},
	goToBasketButtonTopRightMenu:                 {value : '[id="cart-flyout"] [class="icon icon--cart"]'},
	buttonGoToBasketPopupWindow:                  {value : '#add-to-cart-modal .js-gotocart-interaction'},
	buttonContinueShoppingPopupWindow:            {value : '#add-to-cart-modal div.modal-overlay--buttons a[class="button button--default button--decline js-confirmationOverlay"]'},
	spinner:                                      {value : '[class="modal-overlay is-open modal-content"]'},
	error:                                        {value : '[class="well well--message well--error"] div'},
	productAdContainerListItem:                   {value : ".product-ad-slider ul.slider .slider__item[aria-hidden='false'] ~ .slider__item[aria-hidden='false'] .product-entry__action .product-entry__sub-action .add-to-template-button"},
	modalTemplateInput:                           {value : '.js-addToTemplateModal .modal-overlay--content .order-template-list .order-template-list__item:first-child input'},
	modalTemplateAddButton:                       {value : '.js-addToTemplateModal .modal-overlay--buttons .js-addToTemplateSave'},
	addedProductToTemplate:                       {value : '.js-orderTemplateDetailPage .product-list .product-entry'},
	buttonCreateOrderTemplate:                    {value : '.js-create-order-template'},

	/**
	 *  COMMON ACTIONS - STEPS
	 */

	getUrl: () => {

		if (userCategory === constants.userCategory.spb) {
			url = envConfig.spbBaseUrl;
		} else {
			url = '';
		}

		return url;
	},

	navigate: (pageToNavigate, parameter) => {
		let url = helpers.getUrl();

		pageToNavigate = pageToNavigate.toLowerCase();

		if (typeof parameter === 'undefined' || parameter === null) {
			parameter = '';
		}

		switch (pageToNavigate) {

			case 'loginasm':
				browser.url(url + envConfig.url.loginASM);
				helpers.assertPageId(loginPage.pageId.value);
				helpers.acceptCookie();
				break;

			case 'login':
				browser.url(url + envConfig.url.login);
				if (browser.isExisting(loginPage.usernameInput.value)) {
					helpers.assertPageId(loginPage.pageId.value);
				}
				helpers.acceptCookie();
				break;

			case 'registration':
				browser.url(url + envConfig.url.register);
				helpers.assertPageId(registrationPage.pageId.value);

				helpers.acceptCookie();
				registrationPage.acceptDeclineGDPR('accept');
				break;

			case 'cart':
				browser.url(url + envConfig.url.cart);
				helpers.assertPageId(cartPage.pageId.value);
				break;

			case 'checkoutReview':
				browser.url(url + envConfig.url.checkoutReview);
				helpers.assertPageId(checkoutReviewPage.pageId.value);
				break;

			case 'ordertemplate':
				browser.url(url + envConfig.url.orderTemplate);
				helpers.assertPageId(orderTemplateOverviewPage.pageId.value);
				break;

			case 'promotions':
				browser.url(url + envConfig.url.promotions);
				helpers.assertPageId(promotionsOverviewPage.pageId.value);
				break;

			case 'bundles':
				browser.url (url + envConfig.url.bundles);
				break;

			case 'resetpassword':
				browser.url(url + envConfig.url.resetPassword + parameter);
				break;

			case 'emptycrate':
				browser.url(url + envConfig.url.categories.emptyCrate);
				break;

			case 'accountsummary':
				browser.url(url + envConfig.url.accountSummary);
				break;

			case 'approvaldashboard':
				browser.url(url + envConfig.url.approvalDashboard);
				break;

			case 'orderHistory':
				browser.url(url+ envConfig.url.orderHistory);
				break;

			case 'dashboard':
				browser.url(url+envConfig.url.dashboard);
				helpers.assertPageId(dashboardPage.pageId.value);
				break;

			case 'category1':
				browser.url(url + envConfig.url.category1);
				break;

			case 'category2':
				browser.url(url + envConfig.url.category2);
				break;

			case 'promotion1':
				browser.url(url + envConfig.url.promotion1);
				break;

			case 'promotion2':
				browser.url(url + envConfig.url.promotion2);
				break;

			case 'marketplaceproductcategory':
				browser.url(url + envConfig.url.marketplaceProductCategory);
				break;

			default:
				logger.info('==== Please define the page to navigate !!!! ====');
				break;
		}
	},

	navigateToSpecificOrderTemplate: (orderTemplateId) => {

		if (typeof orderTemplateId === 'undefined' || orderTemplateId === null) {
			orderTemplateId = orderTemplateOverviewPage.getTemplateId();
		}
		browser.url(url + envConfig.url.orderTemplate + '/' + orderTemplateId);
	},

	assertPageId: (selector) => {
		browser.waitUntil(function () {
			selector = selector.trim();
			return browser.isExisting(selector) === true
		}, envConfig.defaultWaitUntilTimeout, ' Page ID does not match', envConfig.defaultPollingTime);
	},

	acceptCookie: () => {
		if (browser.isVisible(registrationPage.acceptCookie.value)) {
			helpers.click(registrationPage.acceptCookie.value);
		}
	},

	setValue: function (selector, value) {
		helpers.elementToBeClickable(selector);
		helpers.click(selector);
		browser.clearElement(selector);
		browser.keys(value);
	},

	setValueWithoutClearingForm: function (selector, value) {
		helpers.elementToBeClickable(selector);
		helpers.click(selector);
		browser.keys(value);
	},

	click: function (selector) {
		try {
			helpers.waitElementEnabled(selector);
			browser.click(selector);
			browser.pause(500);

		} catch (e) {
			helpers.waitElementEnabled(selector);
			browser.click(selector);
		}
	},

	elementToBeClickable: function (selector) {

		browser.waitUntil(function () {
			return browser.isExisting(selector) === true
		});

		browser.waitUntil(function () {
			return browser.isVisible(selector) === true
		});

		browser.waitUntil(function () {
			return browser.isEnabled(selector) === true
		});
	},

	getCurrentDateTime: function () {

		let today = new Date();
		let dd = today.getDate();
		let mm = today.getMonth() + 1; //January is 0!
		let yyyy = today.getFullYear();

		let hours = today.getHours();
		let minutes = today.getMinutes();
		let seconds = today.getSeconds();


		if (dd < 10) {
			dd = '0' + dd
		}

		if (mm < 10) {
			mm = '0' + mm
		}

		if (hours < 10) {
			hours = '0' + hours
		}

		if (minutes < 10) {
			minutes = '0' + minutes
		}

		if (seconds < 10) {
			seconds = '0' + seconds
		}

		return dd + '/' + mm + '/' + yyyy + ' ' + hours + ':' + minutes + ':' + seconds;
	},

	getCurrentDateTimeFormatted: function () {
		return helpers.getCurrentDateTime().replace(/\//g, '').replace(/:/g, '').replace(' ', '');
	},

	login: (username, password) => {

		helpers.navigate('login');

		if (browser.isVisible(loginPage.usernameInput.value)) {
			loginPage.login(username, password);
		}
	},

	loginASM: (username, password) => {

		helpers.navigate('loginASM');
		if (browser.isVisible(loginPage.loginButton.value)) {
			loginPage.loginASM(username, password);
		}
	},

	loginSPB: () => {
		helpers.login(envConfig.users.spb.username, envConfig.users.spb.password);
	},

	loginUsingUsernameAndPassword: (userType) => {
		const username = envConfig['users'][userType]['username'];
		const password = envConfig['users'][userType]['password'];
		helpers.loginOpcoSpecific(username, password);
		customerUtility.customer = username;
	},

	loginAndProceedToOrderTemplateOverviewPage: () => {
		helpers.loginOpcoSpecific(envConfig.users.shipTo.username, envConfig.users.shipTo.password);
		helpers.navigate('orderTemplate');
	},

	setCreditLimitName: (value) => {
		name = value;
	},

	setProductCode: (productUniqueCode) => {

		if (typeof productUniqueCode === 'undefined' || productUniqueCode === null) {
			productCode = envConfig.productCode[0]
		} else {
			productCode = productUniqueCode;
		}
	},

	getProductCode: () => {
		if(typeof productCode === 'undefined' || productCode === null ){
			productCode = envConfig.productCode[0];
		}
		return productCode;
	},

	getCreditLimitName: () =>{
		return name;
	},

	getCurrency: (price) => {

		if (userCategory === constants.userCategory.uk || userCategory === constants.userCategory.it) {

			currency = price.substring(0, 1);

		} else {

			currency = price.substring(price.length - 1, price.length);
		}
		return currency;
	},

	getPriceWithoutCurrency: (price) => {

		if (userCategory === constants.userCategory.uk || userCategory === constants.userCategory.it) {

			price = price.substring(1, price.length);
			price = price.replace(/[^0-9.-]+/g, '')/100

		} else {

			price = price.substring(0, price.length - 1);
			price = price.replace(/[^0-9.-]+/g, '')/100
		}
		return price;
	},

	getPriceAsNumber: (priceString) => {
		return priceString.replace(/[^0-9.-]+/g, '')/100;
	},

	clickGoToBasketButtonPopupWindow: () => {
		helpers.clickElementFromListOfElements(helpers.buttonGoToBasketPopupWindow.value, 0);
	},

	clickContinueShoppingButtonPopupWindow: () => {
		helpers.clickElementFromListOfElements(helpers.buttonContinueShoppingPopupWindow.value, 0);
	},

	proceedToDeliveryPage: () => {
		helpers.capturePrices();
		cartPage.clickToContinueToCheckoutButton();
	},

	proceedToCheckoutWithDelivery: (deliveryType) => {
		deliveryType = deliveryType.toLowerCase();

		if(userCategory === constants.userCategory.fr) {
			cartPage.clickToContinueToCheckoutButton();
		} else {
			helpers.capturePrices();
			cartPage.clickToContinueToCheckoutButton();
			checkoutDeliveryPage.selectFirstDeliveryDateFromCalendar(deliveryType);
			checkoutDeliveryPage.clickContinueButton();
			helpers.waitSpinnerDisappear();
		}
	},

	proceedToCheckoutWithDeliveryWithAmount: (deliveryType, desiredAmount) => {
		helpers.getProductCode();
		helpers.changeProductQuantity(desiredAmount);

		helpers.capturePrices();
		cartPage.clickToContinueToCheckoutButton();
		checkoutDeliveryPage.selectFirstDeliveryDateFromCalendar(deliveryType);
		checkoutDeliveryPage.clickContinueButton();
	},

	changeProductQuantity: (desiredAmount) => {
		cartPage.enterDesiredAmount(desiredAmount);
		browser.waitUntil(() => {
			return helpers.getElementAttributeValueFromListOfElements('span.form-quantity__update', 0,'style') === 'display: none;';
		});
	},

	validateAndGetUsername: (username) => {
		if (typeof username === 'undefined' || username == null) {
			username = envConfig.users.shipTo.username
		}
		return username;
	},

	validateAndGetPassword: (password) => {
		if (typeof password === 'undefined' || password == null) {
			password = envConfig.users.shipTo.password
		}
		return password;
	},

	verifyPriceFormat: (selector) => {
		let priceElement = browserTextUtility.getElementTextFromListOfElements(selector, 0);
		let price = helpers.getPriceWithoutCurrency(priceElement);
		if (userCategory === constants.userCategory.uk){

			currency = 'GBP'

		} else {

			currency = 'EUR'
		}

		let formattedPrice = (new Intl.NumberFormat(userCategory, {style: 'currency', currency: currency}).format(price));

		// below written replace *space* with utf-8 *space* is purely for encoding mismatch - please don't remove

		priceElement = priceElement.replace(/\s/g, ' ');
		formattedPrice = formattedPrice.replace(/\s/g, ' ');

		expect(priceElement).to.equal(formattedPrice);
	},

	filter: (array, expectedValue) => {
		return array.filter(function (item) {
			return item[0] === expectedValue;
		});

	},

	/**
	 *
	 *  COMMON ACTIONS FOR ELEMENT FROM LIST OF ELEMENTS
	 */

	getElementAttributeValueFromListOfElements: (selector, itemIndex, attributeName) => {
		let elements, element;

		if (typeof attributeName === 'undefined' || attributeName === null ){
			attributeName = 'value';
		}

		browser.waitUntil(function () {
			return (browser.elements(selector).value).length !== 0
		});

		elements = browser.elements(selector);
		element = elements.value[itemIndex];

		return browser.elementIdAttribute(element.ELEMENT, attributeName).value;

	},

	getElementFromListOfElementsWithExpectedValue: (selector, expectedValue) => {
		let elements, elem, found = false;

		expectedValue = expectedValue.toLowerCase();

		browser.waitUntil(function () {
			return (browser.elements(selector).value).length !== 0
		});

		elements = browser.elements(selector);
		elements.value.forEach((element) => {

			let actual = browser.elementIdText(element.ELEMENT).value;
			actual = actual.toLowerCase().trim();

			if (actual === expectedValue && found === false) {

				found = true;
				elem = element;
				return element;
			}

		});
		return elem;
	},

	getLastElementFromListOfElements: (selector) => {
		let elements, lastElementIndex;

		browser.waitUntil(function () {
			return (browser.elements(selector).value).length !== 0
		});

		elements = browser.elements(selector);
		lastElementIndex = elements.value.length - 1;

		return elements.value[lastElementIndex];
	},

	getFirstElementFromListOfElements: (selector) => {
		let elements;

		browser.waitUntil(function () {
			return (browser.elements(selector).value).length !== 0
		});

		elements = browser.elements(selector);

		return elements.value[0];
	},

	getElementCounts: (selector) => {

		browser.waitUntil(function () {
			return (browser.elements(selector).value).length !== 0
		});

		return (browser.elements(selector).value).length;
	},

	waitSpinnerDisappear: () => {

		browser.waitUntil(function () {
			return browser.isExisting(helpers.spinner.value) === false
		});

	},

	waitElementDisappear: (selector) => {

		browser.waitUntil(function () {
			return browser.isExisting(selector) === false
		});

	},

	waitElementAppear: (selector) => {

		browser.waitUntil(function () {
			return browser.isExisting(selector) === true
		});

	},

	waitElementEnabled: (selector) => {

		browser.waitUntil(function () {
			return browser.isEnabled(selector) === true
		}, envConfig.defaultWaitUntilTimeout, ' === ELEMENT IS NOT ENABLED === \n', envConfig.defaultPollingTime);

	},

	waitErrorDisappear: () => {

		browser.waitUntil(function () {
			return browser.isVisible(helpers.error.value) === false
		});

	},

	clickElementFromListOfElements: (selector, itemIndex) => {
		let elements, element;

		browser.waitUntil(function () {
			return (browser.elements(selector).value).length !== 0
		},envConfig.defaultWaitUntilTimeout, ' Element does not appear after ' + envConfig.defaultWaitUntilTimeout/1000 + 'secs', envConfig.defaultPollingTime);


		elements = browser.elements(selector);
		element = elements.value[itemIndex];

		browser.waitUntil(function () {
			return browser.elementIdEnabled(element.ELEMENT).value === true;
		},envConfig.defaultWaitUntilTimeout, ' Element not enabled after ' + envConfig.defaultWaitUntilTimeout/1000 + 'secs', envConfig.defaultPollingTime);

		browser.elementIdClick(element.ELEMENT);

	},

	setValueToElementFromListOfElements: (selector, itemIndex, string) => {
		let elements, element;

		elements = browser.elements(selector);
		element = elements.value[itemIndex];

		browser.elementIdClear(element.ELEMENT);
		browser.elementIdValue(element.ELEMENT, string);


	},

	selectLastItemOnDropDown: (selector) => {
		let element = helpers.getLastElementFromListOfElements(selector);
		browser.elementIdClick(element.ELEMENT);
	},

	/**
	 *
	 * REUSABLE CART FORM ACTIONS
	 */

	capturePrices: () => {
		cartPage.captureSubtotalPrice();
		cartPage.captureVATPriceWithDelivery(false);
		cartPage.captureTotalPriceWithDelivery(false);
	},

	getProductElement: () => {
		element = helpers.product.value + productCode + '\"]';
		element = element.toString();

		return element;
	},

	getProductInputField: () => {
		productInputField = element + ' input';
		return productInputField;
	},

	getProductDecrementElement: () => {
		decrementProduct = element + ' button .icon--minus';
		return decrementProduct;
	},

	getProductIncrementElement: () => {
		incrementProduct = element + ' button .icon--plus';
		return incrementProduct;
	},

	getProductAddToBasketButton: () => {
		buttonAddToBasket = element + ' [data-product-id-ref=\'' + productCode + '\']';
		return buttonAddToBasket;
	},

	loginOpcoSpecific: (username, password) => {
		if (userCategory === constants.userCategory.fr) {
			loginPageFR.login(username, password);
		} else if (userCategory === constants.userCategory.spb) {
			helpers.loginSPB();
		} else {
			helpers.login(username, password);
		}
	},

	proceedToCheckoutWithDeliveryAndOnlyTotal: (deliveryType) => {
		deliveryType = deliveryType.toLowerCase();
		cartPage.captureSubtotalPrice();
		cartPage.clickToContinueToCheckoutButton();
		checkoutDeliveryPage.selectFirstDeliveryDateFromCalendar(deliveryType);
		checkoutDeliveryPage.clickContinueButton();
	},

	proceedToCheckoutWithoutTotals: (deliveryType) => {
		deliveryType = deliveryType.toLowerCase();
		cartPage.clickToContinueToCheckoutButton();
		checkoutDeliveryPage.selectFirstDeliveryDateFromCalendar(deliveryType);
		checkoutDeliveryPage.clickContinueButton();
	},

	isElementPresentInList: (selector, searchMode, value) => {
		let isMatch, array = [];

		browser.waitUntil(function () {
			return (browser.elements(selector).value).length !== 0
		});

		array = helpers.getListOfElementsBySelector(selector);

		switch (searchMode) {
			case envConfig.searchMode.find:
				isMatch = array.indexOf(value) === -1 ? false : true;
				break;
			case envConfig.searchMode.pattern:
				isMatch = array.some(function(item) { return item.match(value); });
				break;
		}
		return isMatch;
	},

	getListOfElementsBySelector: (selector) => {
		let elements, array = [];

		browser.waitUntil(function () {
			return (browser.elements(selector).value).length !== 0
		});
		elements = browser.elements(selector).value;

		for(let index = 0; index < elements.length; index++) {
			array[index] = browserTextUtility.getElementTextFromListOfElements(selector, index);
		}
		return array;
	},

	formatToBoolean: (displayedFlag) => {
		switch (displayedFlag) {
			case 'should':
				return true;
			case 'should not':
				return false;
			default:
				return displayedFlag;
		}
	},

	getPlaceholderValue: (elem) => {
		return browser.getAttribute(elem,'placeholder');
	},

	//returns only the digits from a string
	extractDigitsFromString: (text) => {
		return text.replace(/^\D+/g, '');
	},

	//creates array with only the digits from a string
	//returns the 3rd value of the array
	getCustomerIdDigits: (text) => {
		return text.match(/\d+/g, '')[2];
	},

	//verifies if customer number is in format 0001234567
	verifyTextMatch: (text) => {
		let matchText = /^[0]{3}[1-9]{7}$/g;
		return matchText.test(text);
	},

	clickAddToTemplateLink: () => {
		helpers.click(helpers.productAdContainerListItem.value);
	},

	getSelectedProductCode: () => {
		return browser.getAttribute(helpers.productAdContainerListItem.value, 'data-product-code');
	},

	getSelectedTemplateCode: () => {
		return browser.getAttribute(helpers.modalTemplateInput.value, 'data-ordertemplate-code');
	},

	addProductToTemplate: () => {
		helpers.click(helpers.modalTemplateAddButton.value);
	},

	setProductQuantity: (quantity) => {
		productQuantity = quantity;
	},

	getProductQuantity: () => {
		return productQuantity;
	},

	insertUuidToEmail: (email) => {
		const splitEmail = email.split('@');
		return splitEmail[0] + uuid() + '@' + splitEmail[1];
	},

};
