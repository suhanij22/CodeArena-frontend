import axios from "axios";

const axiosClient= axios.create({
    baseURL:'http://localhost:1000',
    withCredentials:true,
    headers:{
        'Content-Type':'application/json'
    }
});

export default axiosClient;