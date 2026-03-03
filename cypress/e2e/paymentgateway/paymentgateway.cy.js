import login from "../pageobject/login"
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import paymentgateway from "../pageobject/paymentgateway";


const gateway = new paymentgateway

When("i create paymentlink", () => {
      gateway.CreatePaymentLink();
})



When("i create paymentpage", () => {
      gateway.Createpaymentpage();
})



When("i create split group", () => {
      gateway.Createsplitgroup();
})


When("i create qr code", () => {
      gateway.createqrcode();
})