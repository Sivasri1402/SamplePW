const base=require('@playwright/test')


exports.customtest=base.test.extend({


    testdata1:async ({},use)=>{

      const dt=  { 
            username: "sivaaagowtham6166@gmail.com",
            
            password: "Abcd@123456166",

            selectprod: "iphone 13 pro",
            }

            await use(dt)


         }



    })