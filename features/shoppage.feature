Feature: Validatoion of Shop page

@Regression
Scenario Outline: Place the order in ecommerce website
Given  login ecom application with "<username>" and "<password>"
When   select the "<selectprod>" and add to the cart
Then verify the selected "<selectprod>" displayed and checkout
When  enter the details and place the order after verify "<username>"
Then verify the order displayed with selected "<selectprod>" in Order

Examples:
       | username  | password  | selectprod |
    | sivaaagowtham6166@gmail.com  | Abcd@123456166 | iphone 14 pro |
    | sivagowthi@gmail.com  | Abcd@123456 | ZARA COAT 3 |


@ErrorValidation
Scenario Outline:Checking Error in LoginPage
Given login ecom1 application with "<username>" and "<password>"
Then verify error message displayed


Examples:
    | username  | password  |
    | rahulshetty  | Learning@830$3mK2  | 
    | rahulshettyacademy  | Learning@130$3mK2  | 