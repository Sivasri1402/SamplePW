Feature: ecommerce error page

@ErrorValidation
Scenario Outline:Checking Error in LoginPage
Given login ecom1 application with "<username>" and "<password>"
Then verify error message displayed

Examples:
    | username  | password  |
    | rahulshetty  | Learning@830$3mK2  | 
    | rahulshettyacademy  | Learning@130$3mK2  | 