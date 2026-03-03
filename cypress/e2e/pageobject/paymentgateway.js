class paymentgateway{

paymentlink = "a[href='/payment-gateway/payment-links']"
createpaymentlink = "//span[normalize-space()='Create Payment Link']" //xpath
linktitle = "#name"
title = "amaka"
linkdescription = "#description"
description = "get"
amountfield = "#amount"
amount = "3000"
expirybox = "#expire"
createlinkbtn = "button[type='submit']"

paymentpage = "//span[normalize-space()='Payment Pages']"//xpath
createpaymentpage = "//span[normalize-space()='Create Payment Page']"//xpath
pagetitle = "#name"
title = "amaka"
pagedescription = "#description"
description = "paymak"
currencyfield = "#currency"
currency = "NGN"
amountfield = "#amount"
amount = "3000"
nextbtn = "button[type='submit']"
expiredate = "#expire"
createpage = "button[type='submit']"

splitpayment = "//span[normalize-space()='Split Payments']"//xpath
createsplitgroup = "//span[normalize-space()='Create Split Group']"//xpath
splitgroupname = "#name"
name = "amakaa"
addsubaccountinformation = "//span[@class='truncate font-light text-gray-two']"//xpath
entervalue = "input[id='sub_accounts.[0].split_value']"
value = "6"
creategroupbtn = "button[type='submit']"

qrcode = "a[href='/payment-gateway/qr-codes']"
createqr = "div[id='qr-codes-header'] span"
dynamic = "//div[@role='dialog']//button[1]//div[1]//div[1]"//xpath
codetitle = "#name"
title = "gsh"
codedescription = "#description"
description = "get"
amountfield = "#amount"
amount = "500"
expirybox = "#expire"
createqrcodebtn = "button[type='submit']"

subscriptions = "a[href='/payment-gateway/subscriptions']"
createsubsciption = "//span[normalize-space()='Create Subscription']"//xpath
currencyfield = "button[name='currency']"
currency = "NGN"
planfield = "button[name='plan']"
plan = "Makky Chris"
couponcodefield = "button[name='coupon']"
coupon = "jbkjk"





CreatePaymentLink(){
cy.wait(3000)
cy.get(this.paymentlink).click()
cy.xpath(this.createpaymentlink).click()
cy.get(this.linktitle).type(this.title)
cy.get(this.linkdescription).type(this.description)
cy.get(this.amountfield).type(this.amount)
cy.get(this.expirybox).click()
cy.get(this.createlinkbtn).click()
}


Createpaymentpage(){
cy.wait(3000)
cy.xpath(this.paymentpage).click()
cy.xpath(this.createpaymentpage).click()
cy.get(this.pagetitle).type(this.title)
cy.get(this.pagedescription).type(this.description)
cy.get(this.currencyfield).type(this.currency)
cy.get(this.amountfield).type(this.amount)
cy.get(this.nextbtn).click()
cy.get(this.expiredate).click()
cy.get(this.createpage).click()
}

Createsplitgroup(){
cy.wait(3000)
cy.xpath(this.splitpayment).click()
cy.xpath(this.createsplitgroup).click()
cy.get(this.splitgroupname).type(this.name)
cy.xpath(this.addsubaccountinformation).click()
cy.get(this.entervalue).type(this.value)
cy.get(this.creategroupbtn).click()
}

createqrcode(){
cy.wait(2000)
cy.get(this.qrcode).click()
cy.get(this.createqr).click()
cy.xpath(this.dynamic).click()
cy.get(this.codetitle).type(this.title)
cy.get(this.codedescription).type(this.description)
cy.get(this.amountfield).type(this.amount)
cy.get(this.expirybox).click()
cy.get(this.createqrcodebtn).click()
}
}
export default paymentgateway