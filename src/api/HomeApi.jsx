
import axiosInstance from "./axios";


export const fetchPlans = async() =>{
    
         
        const response = await axiosInstance.get("/api/public/plans");
       
        return response.data;

    
}