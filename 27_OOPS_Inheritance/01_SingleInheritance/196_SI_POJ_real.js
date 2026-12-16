
class BasePage{
    constructor(pageName) {
        this.pageName = pageName;
    }
    open() {
        console.log("Opening the page "+this.pageName);
    }
    close() {
        console.log("Closing the page "+this.pageName   );
    }
}
class LoginPage extends BasePage {
    constructor() {
        super("Login Page");
    }
}

let page = new LoginPage();
page.open();
page.close();