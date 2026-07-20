import React, { useState, useEffect, useRef } from 'react';
import { Paperclip, X, Loader2, UploadCloud, Pause, Play, Users } from 'lucide-react';

import { uploadFileUrl, fetchMembers } from '../api/uploadModalApi';
import { updateFileShare } from '../api/uploadModalApi';
export default function UploadModal({ isOpen, onClose }) {
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const isPause = useRef(false);
  
  const [availableUsers, setAvailableUsers] = useState([]);
  const [selectedUserIds, setSelectedUserIds] = useState([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);

  useEffect(() => {
    if (isOpen) {
       const loadOrganizationMembers = async () => {
        setIsLoadingUsers(true);
        try {
          const data = await fetchMembers();
          setAvailableUsers(data || []);

        } catch (error) {
          console.error("Failed to load organization members context:", error);
        } finally {
          setIsLoadingUsers(false);
        }
      };

      loadOrganizationMembers();

    } else {
      setSelectedFile(null);
      setProgress(0);
      setSelectedUserIds([]);
      setIsUploading(false);
      isPause.current = false;
      setUploadComplete(false);
    }
  }, [isOpen]);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setProgress(0);
      setUploadComplete(false);
    }
  };

  const handleToggleUser = (userId) => {
    setSelectedUserIds((prev) => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId) 
        : [...prev, userId]                
    );
  };

  const formatFileSize = (bytes) => {
    return bytes/(1024*1024*1024);
  };



  const handleUpload = async () => {
    if (!selectedFile) return;
    setIsUploading(true);
    isPause.current = false;

    const formData = {
      fileName: selectedFile.name,
      fileSize: selectedFile.size,
      fileType: selectedFile.type
    };

    try {
      console.log("upload file url is called");
      const fileId = await uploadFileUrl(formData, selectedFile, setProgress, isPause.current);
      
      console.log("file id = " , fileId);
      const response = await updateFileShare(fileId , selectedUserIds);
     
      setUploadComplete(true);
    } catch (error) {
      console.error("Upload failed", error);
    } finally {
        setIsUploading(false);
    }
  };

  const togglePauseResume = () => {
    isPause.current = !isPause.current;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
      <div className="w-full max-w-sm bg-white border border-gray-100 rounded-xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h2 className="text-lg font-bold text-gray-900">Upload File</h2>
          <button 
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

      
        <div className="p-6 space-y-5">
          
        
          {!selectedFile ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center justify-center py-8 px-4 border-2 border-dashed border-gray-300 rounded-lg hover:bg-blue-50 hover:border-blue-400 cursor-pointer transition-colors group"
            >
              <UploadCloud className="w-8 h-8 text-gray-400 group-hover:text-blue-500 mb-2" />
              <p className="text-sm font-medium text-gray-700 group-hover:text-blue-600">Click to select a file</p>
            </div>
          ) : (
            <div className={`flex items-center justify-between p-3 bg-gray-50 border rounded-lg ${isPause.current ? 'border-amber-300 bg-amber-50' : 'border-gray-100'}`}>
              <div className="flex items-center text-sm font-medium text-gray-700 min-w-0">
                <Paperclip className="w-4 h-4 mr-2 text-gray-400 flex-shrink-0" />
                <span className="truncate">{selectedFile.name}</span>
                <span className="ml-2 text-gray-400 flex-shrink-0">
                  ({formatFileSize(selectedFile.size)})
                </span>
              </div>
            
              {progress > 0 && (
                <span className={`text-sm font-bold ml-4 flex-shrink-0 ${
                  progress === 100 ? 'text-green-600' : isPause.current ? 'text-amber-600' : 'text-blue-600'
                }`}>
                  {progress}%
                </span>
              )}
            </div>
          )}

          <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" />

        
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-gray-500" /> Share with:
              </h3>
              {selectedUserIds.length > 0 && (
                <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  {selectedUserIds.length} selected
                </span>
              )}
            </div>

            {isLoadingUsers ? (
            
              <div className="flex items-center justify-center py-6 text-sm text-gray-500 gap-2 bg-gray-50 rounded-xl border border-gray-100">
                <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                <span>Loading team directory...</span>
              </div>
            ) : availableUsers.length === 0 ? (
           
              <div className="text-center py-5 text-xs text-gray-400 bg-gray-50 border border-dashed rounded-xl">
                No active workspace members found.
              </div>
            ) : (
             
              <div className="max-h-36 overflow-y-auto border border-gray-200 rounded-xl divide-y divide-gray-100 bg-white shadow-inner custom-scrollbar">
                {availableUsers.map((user) => {
                  const isChecked = selectedUserIds.includes(user.id);
                  return (
                    <label 
                      key={user.id} 
                      className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-gray-50 transition-all ${
                        isChecked ? 'bg-blue-50/30' : ''
                      }`}
                    >
                      <input 
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleUser(user.id)}
                        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer transition-colors"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-gray-800 truncate">
                          {user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Active Member'}
                        </p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            )}
          </div>

        </div>

        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
         
          {progress === 100 || uploadComplete ? (
            <button disabled className="px-5 py-2 text-sm font-medium text-white bg-green-600 rounded-lg min-w-[140px]">
              Complete!
            </button>
          ) : (isUploading || isPause.current) ? (
            <button
              onClick={togglePauseResume}
              className={`flex items-center justify-center gap-2 px-5 py-2 text-sm font-medium text-white rounded-lg transition-colors min-w-[140px] ${
                isPause.current ? 'bg-amber-500 hover:bg-amber-600' : 'bg-gray-700 hover:bg-gray-800'
              }`}
            >
              {isPause.current ? (
                <><Play className="w-4 h-4" /> Resume</>
              ) : (
                <><Pause className="w-4 h-4" /> Pause</>
              )}
            </button>
          ) : (
            <button
              onClick={handleUpload}
              disabled={!selectedFile}
              className="flex items-center justify-center gap-2 px-5 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors min-w-[140px] disabled:bg-blue-400"
            >
              Upload & Share
            </button>
          )}
        </div>

      </div>
    </div>
  );
}