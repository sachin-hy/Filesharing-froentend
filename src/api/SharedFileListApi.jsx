

import axios from "axios";
import axiosInstance from "./axios";


export const fetchSharedFiles = async() => {

    try{
         const response =   await axiosInstance.get("/api/private/shares/me");

         return response;
    }catch(error) {
        console.log("error while fetching shared files");
    }
}

export const fetchSharedFilesWithInOrganisation = async() => {

    try{
        const response = await axiosInstance.get("/api/private/share");
        return response;
    }catch(error){
        console.log("error while fetching files share data");
    }
}