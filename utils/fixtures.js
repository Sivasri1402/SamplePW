const base = require("@playwright/test")
const { request } = require('@playwright/test');

const loginpayload = { userEmail: "sivaaagowtham6166@gmail.com", userPassword: "Abcd@123456166" }
const orderpayload = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] }



exports.ctest = base.test.extend(
    {
        authenticatedPage: async ({ browser }, use) => {

            const context = await browser.newContext();
            const page = await context.newPage();

            await page.goto("https://rahulshettyacademy.com/client");
            await page.locator("#userEmail").fill("sivaaagowtham6166@gmail.com")
            await page.locator("#userPassword").fill("Abcd@123456166")
            await page.locator("#login").click();
            await use(page)

            //write after /under use comes under teardown like clen up or close
            //if we db connections we can use dbconnection .close
            //to delete data after test

          //  await context.close()
        },

        createOrder: async ({ }, use) => {

            const apicontext = await request.newContext()
            const loginresponse = await apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {
                    data: loginpayload
                })

            const loginresponsejson = await loginresponse.json()
            const logintoken = loginresponsejson.token
            console.log(logintoken)
            console.log(loginresponsejson)

            //create order by using api 
            const orderresponse = await apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data: orderpayload,

                    headers: {
                        'Authorization': logintoken,
                        'Content-Type': 'application/json'
                    }
                }
            )
            const orderresponsejson = await orderresponse.json()
            console.log(orderresponsejson)
            const orderid = orderresponsejson.orders[0]
            console.log(orderid)

            // await use(orderid)-1 value
            await use({ orderid, logintoken })


          //  await context.dispose()


        },

        testDataOrder: async ({ }, use) => {
            const data = {
                userEmail: "sivaaagowtham6166@gmail.com",
                userPassword: "Abcd@123456166",
                ProdName: "ADIDAS ORIGINAL"
            }

            await use(data)

        }
    })