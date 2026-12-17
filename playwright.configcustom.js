// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries:2,
workers:5,
fullyParallel:true,
  timeout: 30 * 1000, //40seconds test timeout global
  expect: {
    timeout: 5000, //assertion timeout global


  },

  reporter: 'html',
  retries:1,//fails test run for 3times

  /*
  use: {
    trace: 'on',
    browserName: 'chromium',
    headless: true,
    screenshot: 'only-on-failure',
    actionTimeout: 30 * 1000,
    navigationTimeout: 30 * 1000,
    //action timeout global


  },*/

  projects: [
    {
      name: 'chromiumexecution',
      use: {
        trace: 'on',
        browserName: 'chromium',
        headless: false,
        screenshot: 'only-on-failure',
        //video:'retain-on-failure'
        video:'retain-on-failure',
       // ignoreHTTPSErrors:true,//automatically accept the ssl certifcation erro issue page
        //your connect is not private
      // permissions:['geo-location'],//automatically allow pop like location
       // viewport:{width:720,height:720}
       
      },
    },
     {
      name: 'webkitexecution',
      use: {
        trace: 'retain-on-failure',
        browserName: 'webkit',
        headless: false,
        screenshot: 'off',
        video:'on-first-retry',
        ...devices['iPhone 11 Pro']
        

      },
    },

  ]


});

// npx playwright test clientapppofixture.spec.js --config=playwright.configcustom.js --project=chromiumexecution