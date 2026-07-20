

import  axiosInstance  from "./axios";



export const fetchRecentActivity = async () => {

    try{

        const res = await axiosInstance.get("/api/private/recent-activity");
        console.log("fething recent acity data " , res.data);
        
        return res.data;

    }catch(error)
    {
         console.log("error while fetching recent activity", error);
    }
}




export const fetchTotalUsersAndFiles = async () =>{

    try{

        const res = await axiosInstance.get("/api/private/users/files/count");

        return res;

    }catch(error){
        console.log("error while fetching total users  = ", error);
    
    }
}

export const fetchTotalUsers = async () => {

    try{
          const res = await axiosInstance.get("/api/private/users/count");

          return res;
    }catch(error){
        console.log("error while fetching total users  = ", error);
    }
}

export const fetchTotalFiles = async () => {

    try{
       
        const response = await axiosInstance.get(`/api/private/files/count`);

        return response;

    }catch(error){
        console.log("error while fetching total files");
    }
}

export const fetchStorageDetails = async () => {

    try{
        
         const response = await axiosInstance.get("/api/private/storageDetails");
         return response;
    }catch(error)
    {
        console.log("error while fetching file storage data");
    }
}