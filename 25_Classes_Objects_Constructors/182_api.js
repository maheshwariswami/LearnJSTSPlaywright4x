class APIClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

     get(path) {
      
        return this.baseURL + path;
    }
}

let apiClient = new APIClient('https://api.example.com');
let products = apiClient.get('/products');    
console.log(products);