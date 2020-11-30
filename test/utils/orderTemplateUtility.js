module.exports = new class OrderTemplateUtility {

	set templateID(templateID)
	{
		this._templateID = templateID;
	}

	get templateID()
	{
		return this._templateID;
	}

	set addedProduct(product)
	{
		this._addedProduct = product;
	}

	get addedProduct()
	{
		return this._addedProduct;
	}

	set addedProductTemplateEntryPK(pk)
	{
		this._addedProductTemplateEntryPK = pk;
	}

	get addedProductTemplateEntryPK()
	{
		return this._addedProductTemplateEntryPK;
	}

	set templateName(name)
	{
		this._templateName = name;
	}

	get templateName()
	{
		return this._templateName;
	}

	set templatePK(pk)
	{
		this._templatePK = pk;
	}

	get templatePK()
	{
		return this._templatePK;
	}
};