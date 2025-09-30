import axios from 'axios';


export const httpGet = (url, token) => {
    return axios.get(url , {
        headers: {
            Authorization: `Bearer ${token}`
          }
    }).then(response => response.data)
    .catch( error =>  {throw error.response?.data || error.message;});
};


export const httpPost = (url, data, token) => {
    return axios.post(url, data, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
    }).then(response => response.data)
    .catch(error => error.response?.data || { error: error.message });
};
