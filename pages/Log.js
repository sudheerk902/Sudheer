exports.Log=
class Log{
          constructor(page){
                    this.page=page;
                    this.username ="#f_name";
                    this.password ="#f_email";
                    this.loginButton ="#lp-next-btn";

          }
          async gotoLog(){
                    await this.page.goto('https://quikchex.in/lp/hr-software/?utm_source=google&utm');

          }
          async login(fullName, Email){
                    await this.page.locator(this.username).fill(fullName);
                    await this.page.locator(this.password).fill(Email);
                    await this.page.locator(this.loginButton).click();
          }
}