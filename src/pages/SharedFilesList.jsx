import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Share2 } from 'lucide-react'; // Friendly empty state icon
import SharedFile from './SharedFile';
import { fetchSharedFiles } from '../api/SharedFileListApi';
import { useAuth } from '../context/AuthContext';
import { fetchSharedFilesWithInOrganisation } from '../api/SharedFileListApi';

export default function SharedFilesList() {
     const navigate = useNavigate();
  
     const {isAdmin} = useAuth();

     console.log("isAdmin sharefile list page = ", isAdmin);


     const [sharedFilesData, setSharedFileData] = useState([]);

  // const [sharedFilesData, setSharedFileData] = useState([
  //   { 
  //     id: 1, 
  //     fileName: 'Q4-Financial-Report.pdf', 
  //     type: 'pdf', 
  //     sharedByName: 'Sarah Smith', 
  //     size: '2.4 MB' 
  //   },
  //   { 
  //     id: 2, 
  //     fileName: 'Homepage-Design.png', 
  //     type: 'image', 
  //     sharedByName: 'Mike Johnson', 
  //     size: '1.2 MB' 
  //   },
  //   { 
  //     id: 3, 
  //     fileName: 'Employee-Directory.csv', 
  //     type: 'spreadsheet', 
  //     sharedByName: 'Alice Cooper', 
  //     size: '850 KB' 
  //   }
  // ]);

  
  useEffect(() => {
    const getFileList = async () => {
      try {

        if(isAdmin){
             
          console.log("isAdmin sharefile list page dsda= ", isAdmin);
          const res = await fetchSharedFilesWithInOrganisation();
          setSharedFileData(res.data || []);

        }else{
             const res = await fetchSharedFiles();
             setSharedFileData(res.data || []);
        }
        
        
      } catch (error) {
        console.error("Error while fetching shared files list:", error);
      }
    };
    
    getFileList(); 
  }, []);
  

  return (
    <div className="max-w-3xl mx-auto p-6">
      <button 
        className="cursor-pointer text-sm text-blue-600 hover:text-blue-800 font-medium mb-4 flex items-center gap-1" 
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>
       {
          isAdmin ? (
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Files Shared In Organisation</h2>
          ) 
          : 
          (<>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Files Shared With Me</h2>
          </>
          )
       }
      
    
      {sharedFilesData.length === 0 ? (
        
       
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl p-12 bg-gray-50/50 text-center min-h-[300px]">
         
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            No files shared yet
          </h3>
          <p className="text-sm text-gray-500 max-w-sm leading-relaxed">
            When team members share corporate metadata assets or documents with your account, they will map right here.
          </p>
        </div>

      ) : (
        
       
        <div className="space-y-3">
          {sharedFilesData.map((singleFile) => (
            <SharedFile key={singleFile.id} file={singleFile} />
          ))}
        </div>

      )}
    </div>
  );
}