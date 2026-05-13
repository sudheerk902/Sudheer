export class LoginPage {
          constructor(page) {
                    this.page = page;
                    this.loginText = 'a#login2';
                    this.enterUserName = '#loginusername';
                    this.enterPassword = '#loginpassword';
                    this.clikbtn = "//button[text()='Log in']";
          }

          async gotoLoginPage() {
                    await this.page.goto('https://www.demoblaze.com/');
          }

          async login(username, password) {
                    await this.page.locator(this.loginText).click();
                    await this.page.locator(this.enterUserName).fill(username);
                    await this.page.locator(this.enterPassword).fill(password);
                    await this.page.locator(this.clikbtn).click(); 
          }
}