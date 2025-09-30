import axios from 'axios';
import { httpGet,  httpPost} from "./http";


export const login = async (name, password) =>{
    try {
        const res = await httpPost('http://localhost:5000/api/users/login',{
            name, password
        });
        if(res.token){
            localStorage.setItem('authToken', res.token);
            console.log("Token saved to localStorage:", res.token);
        }
        return res;
    } catch (error) {
        return { error : error.message };
    }
}

export const register = async (name, password) => {
    try {
        const res = await httpPost('http://localhost:5000/api/users/register',{
            name, password
        });
       if(res.token){
        localStorage.setItem('authToken', res.token);
            console.log("Token saved to localStorage:", res.token);
        }
        return res;
       
    } catch (error) {
        return { error : error.message };
    }
};

export const logout = async () =>{
    const token = localStorage.getItem('authToken');
    try {
        const res = await fetch('http://localhost:5000/api/users/logout',{
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        localStorage.removeItem('authToken');
        return await res.json();
    } catch (error) {
        return { error : error.message };
    }
};