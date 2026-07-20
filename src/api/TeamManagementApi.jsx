
import axiosInstance from "../api/axios";

export const fetchTeamMembers = async () => {

   
     try{
           const response = await axiosInstance("/api/private/members");

           return response;
     }catch(error)
     {
        console.log("error while fetching team memebrs");
     }
}