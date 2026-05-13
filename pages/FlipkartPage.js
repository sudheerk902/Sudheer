exports.FlipkartPage = class FlipkartPage {
          constructor(page) {
                    this.page = page;

                    // Locators
                    this.login = "//span[text()='Login']";
                    this.signUpLink = "//span[text()='Sign Up']";
                    this.mobileInput = "//input[@placeholder='Enter Mobile number']";
                    this.continueBtn = "//span[text()='CONTINUE']";
          }

          // Launch Flipkart
          async launch() {
                    await this.page.goto('https://www.flipkart.com/');
          }

          // Click Login and then Sign Up
          async openSignUpPage() {
                    await this.page.locator(this.login).click();
                    await this.page.locator(this.signUpLink).click();
          }

          // Fill mobile number and click Continue
          async enterMobileNumber(mobileNumber) {
                    await this.page.waitForSelector(this.mobileInput, { state: 'visible' });
                    await this.page.locator(this.mobileInput).fill(mobileNumber);
                    await this.page.waitForSelector(this.continueBtn, { state: 'visible' });
                    await this.page.locator(this.continueBtn).click();
          }
};
