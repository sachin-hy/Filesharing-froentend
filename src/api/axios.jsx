 import axios from 'axios'; 
import toast from 'react-hot-toast';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

//"http://3.25.215.46:8081";
//https://fileupload-backend-1-98ix.onrender.com

const axiosInstance =  axios.create({
    baseURL : `${BASE_URL}`,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    }

 });


 axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
},
// if return normal error then axios may think it  as a normal return value
(error) => Promise.reject(error)
);


axiosInstance.interceptors.response.use(
  (res) => res,
  (err) => {
    
    if(!err.response){
        toast.error("Network error. Please check your connection.");
        console.log("nerwok error ho gye bhai , net chek kr le ek bar")
        console.error("Network error: ", err);
    }else if(err.response.status === 401)
    {
       const errorMessage = err.response?.data?.message || "Token Has Expired. Please log in again.";
       toast.error(errorMessage);
       localStorage.removeItem("accessToken");
       window.location.href = "/login";

    }
    else{
         
      const {message } = err.response.data;

      toast.error(message);
    }
    // } else if (err.response?.status >= 400) {
    //   toast.error(err.response?.data?.message || `Error: ${err.response.status}`);
    // }


    // if (err.response?.status === 401) {
    //   window.location.href = "/login";
    // }
    return Promise.reject(err);
  }
);


export default axiosInstance;