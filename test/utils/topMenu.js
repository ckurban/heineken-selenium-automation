const browserTextUtility = require('../utils/browserTextUtility');

module.exports = {

    productItem:                    {value : '[class="form-quantity__input form-control"]'},
    myACCOUNT:                      {value : '.atm-MYACCOUNT'},
    myAccount:                      {value : 'li span.yCmsComponent.nav__link.js_nav__link a[title="My Account"]'},
    myAccountSk:                    {value : '.atm-Môjúčet'},
    products:                       {value : 'li span [title][class^="atm-"]'},
    subMenuPrefix:                  {value : 'li [class="sub-navigation-section "] a[href*="'},
    subMenuPostfix:                 {value : '"][title][class^="atm-"]'},

    navTo: (productDisplayOrderNumber, products, categoryDisplayOrderNumber, sortType) => {

        switch (sortType){

            case 'type':
                sortType = 1;
                break;

            case 'format':
                sortType = 2;
                break;

            case 'brand':
                sortType = 3;
                break;

            case 'offer':
                sortType = 4;
                break;

            default:
                sortType = 1;
                break;
        }

        let root = 'li:nth-child(' + products + ') ';

        let productList = root + 'span.yCmsComponent.nav__link.js_nav__link a';
        let categoryList = root + '.sub-navigation-section:nth-child(' + sortType + ') ul li:nth-child(' + categoryDisplayOrderNumber + ') a';

        helpers.clickElementFromListOfElements(productList, 0);
        helpers.clickElementFromListOfElements(categoryList, 0);
        helpers.setValueToElementFromListOfElements(topMenu.productItem.value, productDisplayOrderNumber - 1, envConfig.amounts.amount);

    },

    navToMyAccount: () => {

        if (userCategory === constants.userCategory.sk) {
            helpers.clickElementFromListOfElements(topMenu.myAccountSk.value, 0);
        } else {
            if (browser.isExisting(topMenu.myACCOUNT.value)) {
                helpers.clickElementFromListOfElements(topMenu.myACCOUNT.value, 0);
            } else {
                helpers.clickElementFromListOfElements(topMenu.myAccount.value, 0);
            }
        }
    },

    clickMenuItems: () => {
        let products = browser.elements(topMenu.products.value);

        // ATTENTION  : **firstNavMenu** is to test first 2 top navigation - to minimise execution time !!!!
        let firstNavMenu = products.value.length - (products.value.length - 1);

        for(let index = 0; index <= firstNavMenu; index++){

            let title = browserTextUtility.getElementTextFromListOfElements(topMenu.products.value, index);

            helpers.clickElementFromListOfElements(topMenu.products.value, index);

            title = title.toLowerCase();
            let first = title[0];
            let upper = first.toUpperCase();

            title = title.replace(first,upper);

            let subMenuSelector = topMenu.subMenuPrefix.value + title +topMenu.subMenuPostfix.value;

            let subMenuItems = browser.elements(subMenuSelector);

            // ATTENTION  : **firstNavMenu** is to test first SUB MENU navigation - to minimise execution time !!!!
            let firstSubMenItem = subMenuItems.value.length - (subMenuItems.value.length - 1);

            for (let subMenuIndex = 1; subMenuIndex <= firstSubMenItem; subMenuIndex++) {

                let href = helpers.getElementAttributeValueFromListOfElements(subMenuSelector, subMenuIndex, 'href');
                helpers.clickElementFromListOfElements(subMenuSelector, subMenuIndex);

                let actual = browser.getUrl();

                expect(actual).to.equal(href);

                browser.back();
                helpers.clickElementFromListOfElements(topMenu.products.value, index);
            }
        }
    }


};

















