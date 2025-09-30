import { httpGet } from "./http";


export const fetchProducts = () => {
    const token = localStorage.getItem("authToken");
    return httpGet('http://localhost:5000/api/products', token)
    .then(data => {console.log('products:',data); return data;})
    .catch((error) => { console.log('== error fatching products:', error); throw error})
};