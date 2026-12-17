class LoginPage {
    //page object page clas contain location and action or methods
    constructor(page) {

        this.page = page

        this.username= page.locator("#userEmail")
        this.password = page.locator("#userPassword")
        this.loginbtn = page.locator("#login")
    }

    async goTo() {

        await this.page.goto("https://rahulshettyacademy.com/client");
    }

    async loginFunction(username, password) {

        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginbtn.click();

    }

}

module.exports = { LoginPage }