//retry 
//npx cucumber-js --tags=@Regression --retry=2 --exit --format=json:cucumberreport.json


//html report:

//npx cucumber-js --tags=@ErrorValidation --exit --format=html:cucumberreport.html
//npx cucumber-js --tags=@Regression --retry=2 --exit --format=json:cucumberreport.json

//parallel 2 scenarios are there so give 2

//npx cucumber-js features/shoppage.feature --parallel=2 --exit

//Tags based on tag we can run 

//npx cucumber-js --tags=@ErrorValidation --exit
//npx cucumber-js --tags=@Regression --exit


//Based on specific feature file we can run

//npx cucumber-js features/shoppage.feature --exit
//npx cucumber-js features/errorshoppage.feature --exit


//overall run
//npx cucumber-js --exit

//to install cucumber
//npm install @cucumber/cucumber
