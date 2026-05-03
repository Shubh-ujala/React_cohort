// its work is to do API calls

import axios from 'axios';
import tokenStore from './tokenStore.js'

const Base_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'


export const api = axios.create({
    baseURL:Base_URL,
    headers:{
        'Content-Type':'application/json'
    }
})

// we can stop the req, res
api.interceptors.request.use((config) =>{
    const token = tokenStore.getAccess();
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }
    return config;
})

//
api.interceptors.response.use((response)=> response,
async (error) =>{
    if(error.response.staus === 401){
        //TODO
    }
})