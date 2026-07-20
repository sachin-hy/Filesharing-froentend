import React, { useState } from 'react';
import { FileText, Image, FileSpreadsheet, Download, File } from 'lucide-react';
import toast from 'react-hot-toast';
import { downloadFile } from '../api/DownloadFileApi';
import { useAuth } from '../context/AuthContext';



export default function SharedFile(props) {
  const [isDownloading, setIsDownloading] = useState(false);
  const {isAdmin} = useAuth();

  let FileIcon = File; 
  let iconColorClass = "text-gray-400 bg-gray-50";

  if (props.file.type === 'pdf') {
    FileIcon = FileText;
    iconColorClass = "text-red-500 bg-red-50";
  } else if (props.file.type === 'image') {
    FileIcon = Image;
    iconColorClass = "text-purple-500 bg-purple-50";
  } else if (props.file.type === 'spreadsheet') {
    FileIcon = FileSpreadsheet;
    iconColorClass = "text-green-500 bg-green-50";
  }

  let iconContainerClass = "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 " + iconColorClass;

  const handleDownloadClick = async () => {
    setIsDownloading(true);
  
    try {
     
      console.log("download file is called");
      await downloadFile(props.file.id);
      toast.success("Downloading: " + props.file.fileName);

    } catch (error) {
      console.log("error while downloading file = " , error);
      toast.error("Download failed. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  }



  return (
    <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow mb-3">
      
      
      <div className="flex items-center space-x-4">
        <div className={iconContainerClass}>
          <FileIcon className="w-5 h-5" />
        </div>
        
        <div>
          <p className="text-sm font-bold text-gray-900">{props.file.fileName}</p>
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-xs text-gray-500">Shared by: {props.file.sharedByFullName}</span>
            <span className="text-gray-300">•</span>
            {isAdmin && (
                  <span className="text-xs text-gray-500">
                        Shared With: {props.file.sharedWithFullName}
                  </span>
            )}
            
            <span className="text-xs text-gray-500"> {props.file.size}</span>
          </div>
        </div>
      </div>

    
      <button 
        onClick={handleDownloadClick}
        disabled={isDownloading}
        className={`flex items-center justify-center px-4 py-2 rounded-lg font-medium text-sm transition-colors w-32
          ${isDownloading 
            ? 'bg-blue-50 cursor-not-allowed' 
            : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
          }`}
      >
        {isDownloading ? (
          
         
          <div className="flex flex-col items-center w-full space-y-1.5 py-1">
            <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider">
              Downloading
            </span>
          
            <div className="w-full h-1.5 bg-blue-200 rounded-full overflow-hidden">
              
              <div className="w-full h-full bg-blue-600 animate-pulse"></div>
            </div>
          </div>

        ) : (
          
         
          <div className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Download</span>
          </div>

        )}
      </button>

    </div>
  );
}