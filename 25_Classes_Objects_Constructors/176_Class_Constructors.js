class credentials
{
    #apiKey
    #region

    constructor(user ,apikey)
    {
        this.#region = "US"
        this.#apiKey = apikey;
        this.user = user; // directly creating a public property without using 'this' keyword
    }
    getAuthentication()
    {
        console.log(`User: ${this.user}`);
        console.log(`API Key: ${this.#apiKey}`);
        console.log(`Region: ${this.#region}`);
    }
}

const cred = new credentials("RobDoe", "12345");
cred.getAuthentication();
cred.user = "JaneDoe"; // Modifying the public property
cred.getAuthentication();