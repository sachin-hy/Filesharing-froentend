

import axiosInstance from './axios';
import axios from "axios";
import toast from 'react-hot-toast';



export const fetchMembers = async () => {
  
  

  try {
    const response = await axiosInstance.get(`/api/private/members`); 
    
    return response.data;

  } catch (error) {
    console.error("Error fetching members: ", error);
  } 
};



const CONCURRENCY_LIMIT = 5;
const BATCH_SIZE = 10;
const MAX_RETRIES = 4;

export const uploadFileUrl = async (
  formData,
  selectedFile,
  setProgress,
  isPaused
) => {
  try {
    const fileKey = `uploadState_${selectedFile.name}_${selectedFile.size}_${selectedFile.lastModified}`;

    // retrive the file key from the localstorage
    const existingUpload = localStorage.getItem(fileKey);

    // if file key does not exist
    if (!existingUpload) {
      // send backend request to get the upload id and s3key to upload the file to aws3 buccket
      const res = await axiosInstance.post("/api/private/files/initiate", formData);

      const { uploadId, s3Key, chunkSize, totalChunk } = res.data;

      console.log("s3Key = " ,s3Key, "  uploadId = ", uploadId, "  chunksize = " , chunkSize, "  totalChunk" , totalChunk);
      
      const uploadState = {
        uploadId,
        s3Key,
        chunkSize,
        totalChunk,
        uploadParts: [],
      };

      // store the data of the file details to loacal storage
      localStorage.setItem(fileKey, JSON.stringify(uploadState));

      // call the presign url to uplad the file
      return await getPresignedUrl(
        uploadState,
        selectedFile,
        fileKey,
        setProgress,
        isPaused
      );
    } 
    
    // if filekey exist in the localstorage
    else {
      const uploadState = JSON.parse(existingUpload);

      console.log(" upload status = ", uploadState);
     
     
      return await getPresignedUrl(
        uploadState,
        selectedFile,
        fileKey,
        setProgress,
        isPaused
      );
    }
  } catch (e) {
    console.error(e);
    toast.error("Something went wrong. Please try again later.");
    setProgress(0);
    throw e;
  }
};


// generate the presigned url for uploading the files
export const getPresignedUrl = async (
  uploadState,
  selectedFile,
  fileKey,
  setProgress,
  isPaused
) => {
  try {
    const {
      uploadId,
      s3Key,
      chunkSize,
      totalChunk,
    } = uploadState;


    // store the chunk number which have been uploaded to a set
    const uploadedPartSet = new Set(
      uploadState.uploadParts.map((p) => p.partNumber)
    );



    const queue = [];

    // push all the parts to queue which are not uploaded yet
    for (let i = 0; i < totalChunk; i++) {
      if (!uploadedPartSet.has(i + 1)) {
        queue.push(i);
      }
    }


    const activeTasks = new Set();

    // upload the chunk to the aws3 bucket
    const uploadNext = () => {

      if (queue.length === 0 || isPaused.current) {
        return null;
      }

      // extract the part from the queue
      const i = queue.shift();

      // cal the start positon of chunk
      const start = i * chunkSize;

      //cal the end postion of the chunk
      const end = Math.min(
        selectedFile.size,
        (i + 1) * chunkSize
      );

      // extract the chunk from the file
      const chunk = selectedFile.slice(start, end);

      // task is to get the presign url and using that url 
      // upload the chunk to aws3 buckect
      const task = (async () => {
        try {
          console.log("upload id and part number = " , uploadId, "   " , i +1);
          const urlResponse = await axiosInstance.post(
            "/api/private/files/presigned-url",
            {
              partNumber: i + 1,
              uploadId,
              s3Key,
            }
          );

          const { url } = urlResponse.data;

          const res = await retryUploadChunk(
            url,
            chunk,
            MAX_RETRIES,
            i + 1,
            uploadId,
            s3Key
          );

          const etag = res.headers.get("ETag");

          if (!etag) {
            throw new Error(
              `Missing ETag for part ${i + 1}`
            );
          }

          const partInfo = {
            partNumber: i + 1,
            etag,
          };

          uploadState.uploadParts.push(partInfo);

          const uploaded =
            uploadState.uploadParts.length;


          if (
            uploaded % BATCH_SIZE === 0 ||
            uploaded === totalChunk
          ) {
            localStorage.setItem(
              fileKey,
              JSON.stringify(uploadState)
            );
          }

          setProgress(
            Math.round(
              (uploaded / totalChunk) * 100
            )
          );
        } finally {
          activeTasks.delete(task);
        }
      })();

      // add the task to  the active task set
      activeTasks.add(task);

      
    };



    while (
      queue.length > 0 ||
      activeTasks.size > 0
    ) {

      // if is paused to clicked then upload the current parts in active task
      // and save the details to local storage
      if (isPaused.current) {
        await Promise.all(activeTasks);

        localStorage.setItem(
          fileKey,
          JSON.stringify(uploadState)
        );

        return;
      }

      // if active task have less part then limit and queue also have
      // part to upload then call uplad next
      if (
        activeTasks.size < CONCURRENCY_LIMIT &&
        queue.length > 0
      ){
          uploadNext();
       }
      else if (activeTasks.size > 0) {
        // else if part have size greter then the current size
        await Promise.race(activeTasks);
      }
    }


    // sort the part numbers in uploadPart array
    const sortedParts = [
      ...uploadState.uploadParts,
    ].sort(
      (a, b) => a.partNumber - b.partNumber
    );


    // call the complete upload function to save the data to database
    return await completeUpload(
      sortedParts,
      uploadId,
      s3Key,
      fileKey
    );

  } catch (e) {
    console.error(e);
    toast.error(
      "Upload failed. Please try again later."
    );

    throw e;
  }
};




const retryUploadChunk = async (
  url,
  chunk,
  maxRetries,
  partNumber,
  uploadId,
  s3Key
) => {

  let currentUrl = url;

  for ( let attempt = 1; attempt <= maxRetries; attempt++) {
    
    try {
      const res = await fetch(currentUrl, {
        method: "PUT",
        body: chunk,
      });

      if (res.ok) {
        return res;
      }

      
      if ( res.status === 401 || res.status === 403) {
        // if max retry reached then throw the error
        if (attempt === maxRetries) {
          throw new Error(
            "Presigned URL expired and max retries reached."
          );
        }


        // again fetch the presigned url form the backend
        const urlResponse = await axiosInstance.post("/api/private/files/presigned-url",
            {
              partNumber,
              uploadId,
              s3Key,
            }
          );

        currentUrl = urlResponse.data.url;

        // take the presing url and move to the start of the forloop
        continue;
      }

      throw new Error(
        `Upload failed with status ${res.status}`
      );

    } catch (err) {
      if (attempt === maxRetries) {
        throw err;
      }

      console.log("error while uploading chunk to awss3 bucket = " , err);
      // if something wrong happens then call a sllep function of 1 second 
      // and again run the loop to upload the chunk
      await sleep(attempt * 1000);
    }


  }
};




export const completeUpload = async (
  etags,
  uploadId,
  s3Key,
  fileKey
) => {
  try {
    const response = await axiosInstance.post(
      "/api/private/files/complete",
      etags,
      {
        params: {
          uploadId,
          s3Key,
        },
      }
    );


    // after successfully uploading and storaing the details inmy database
    // remove the local storage

    localStorage.removeItem(fileKey);

    toast.success(
      "File uploaded successfully!"
    );

    return response.data.fileId;

  } catch (error) {
    if (error.response?.status === 401) {
      toast.error(
        "Session expired! Please login again."
      );
    } else {
      toast.error(
        "Something went wrong! Please try again later."
      );

    }

    throw error;
  }
};




export const updateFileShare = async(fileId, userIds) => {
  try{
      await axiosInstance.post("/api/private/shares",{
        fileId,
        userIds
      });
      console.log("file share updated");
  }catch(error){
     toast.error("Failed to update file share. Please try again later.");

     console.error("Error updating file share: ", error);
   
      throw error;
    }


}




const sleep = (ms) =>
  new Promise((resolve) =>
    setTimeout(resolve, ms)
  );