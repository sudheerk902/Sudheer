exports.Automation=
class Automation{
          constructor(page){
                    this.page=page;
                    this.username="#name";
                    this.email ="#email";
                    this.address ="#textarea";
                    this.tabs =".wikipedia-search-input";
          }
          async gotoAutomation(){
                    await this.page.goto('https://testautomationpractice.blogspot.com/');

          }
          async fillform(Name,Email,Address,Tabs){
                    await this.page.locator(this.username).fill(Name);
                    await this.page.locator(this.email).fill(Email);
                    await this.page.locator(this.address).fill(Address);
                    await this.page.locator(this.tabs).fill(Tabs);
          }
          
}