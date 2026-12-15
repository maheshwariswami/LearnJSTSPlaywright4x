class Browser {
    #name;
    #version;
  
    constructor(name, version) {
        this.name = name;
        this.version = version;
    }
    startBrowser() {
        console.log(`Starting ${this.name} version ${this.version}`);
    }
    closeBrowser() {
        console.log(`Closing ${this.name} version ${this.version}`);
    }
}

let chromeBrowser = new Browser("Chrome", "91.0");
chromeBrowser.startBrowser();
chromeBrowser.closeBrowser();
let edgeBrowser = new Browser("Edge", "122.0");
edgeBrowser.startBrowser(); 
edgeBrowser.closeBrowser();