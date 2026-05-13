exports.Automation1=
class Automation1{
constructor(page){
          this.page=page;
          this.checkbox="#sunday";
          this.radiobutton ="#male";
          this.name ="#name";
}
async goto(){
          await this.page.goto('https://testautomationpractice.blogspot.com/');

}
async username(Name){
          await this.page.locator(this.name).fill(Name);
}
async box(){
          await this.page.locator(this.checkbox).click();
}
async box2(){
          await this.page.locator(this.radiobutton).click();
}
}