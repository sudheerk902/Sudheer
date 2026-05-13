exports.File = class File {
          constructor(page) {
                    this.page = page;
                    this.login = "#login2";
                    this.username = "#loginusername";
                    this.password = "#loginpassword";
                    this.loginbutton = "//button[text()='Log in']";
                    this.clickproduct = "//a[text()='Samsung galaxy s6']";
                    this.addtocartproduct = "//a[@class='btn btn-success btn-lg']";
          }

          async goto() {
                    await this.page.goto("https://www.demoblaze.com/");
          }

          async loginpage(Username, Password) {
                    await this.page.locator(this.login).click();
                    await this.page.locator(this.username).fill(Username);
                    await this.page.locator(this.password).fill(Password);
                    await this.page.locator(this.loginbutton).click();
          }

          async product() {
                    await this.page.locator(this.clickproduct).click();
                    await this.page.waitForTimeout(2000);

                    // Handle alert before clicking Add to Cart
                    this.page.on('dialog', async dialog => {
                              console.log("Alert message:", dialog.message());
                              await dialog.accept();
                    });
                    await this.page.waitForTimeout(5000);

                    await this.page.locator(this.addtocartproduct).click();
          }
};
