
import axiosInstance from "./axios";
import streamSaver from 'streamsaver';
import toast from "react-hot-toast";

export const downloadFile = async (fileId) => {

    try {
        const response = await axiosInstance.get(`/api/private/download/${fileId}`);

        console.log("response result = ", response.data);

        const { downloadUrl, fileName , fileSize  } = response.data;
         
        console.log("download url = ", downloadUrl);
        console.log("fileNamr = ", fileName);
        console.log("fileSize = " , fileSize);


        const res = await fetch(downloadUrl);

        if (!res.ok) {
            throw new Error(`Failed to fetch file: ${res.statusText}`);
        }

        const fileStream = streamSaver.createWriteStream(fileName, {
            size: fileSize
        });

        const readStream = res.body.getReader();
        const writeStream = fileStream.getWriter();

        const pump = async () => {

            try {
                const { done, value } = await readStream.read();

                if (done) {
                    await writeStream.close();
                    toast.success("File download completed");
                    return;
                }

               // fileSizeSum += value.length;
                await writeStream.write(value);

                return pump();

            } catch (error) {
                writeStream.abort();
                throw error;

            }
        };
        await pump();


    } catch (error) {
        console.error("Error while downloading file:", error);
        throw error;
    }
}