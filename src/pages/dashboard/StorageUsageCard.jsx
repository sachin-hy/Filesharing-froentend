
import { HardDrive } from 'lucide-react';
import React from 'react';
import { useEffect, useState } from 'react';
import { fetchStorageDetails } from '../../api/dashboardApi';


export default function StorageUsageCard() {

  const [usedStorageGB, setUsedStorageGB] = useState(0);
  const [quotaStorageGB, setQuotaStorageGB] = useState(0);

  useEffect( () => {
     
     const fetchStorageData = async () => {
            
          try{
              const response = await fetchStorageDetails();
              setUsedStorageGB(response.data.usedStorageGB);
              setQuotaStorageGB(response.data.quotaStorageGB);

          }catch(error)
          {
            console.error("Error while fetching storage data", error);
          }
     }

     fetchStorageData();
  },[]);



  const usedGB = usedStorageGB;
  const quotaGB = quotaStorageGB ;
  const percentage = ((usedGB / quotaGB) * 100);

  const getProgressColor = () => {
    if (percentage >= 90) return 'bg-red-600';
    if (percentage >= 75) return 'bg-yellow-600';
    return 'bg-blue-600';
  };

  const getTextColor = () => {
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 75) return 'text-yellow-600';
    return 'text-blue-600';
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center">
          <HardDrive className="w-5 h-5 mr-2 text-gray-600" />
          Storage Usage
        </h2>
       
      </div>

      <div className="mb-3">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-2xl font-bold ${getTextColor()}`}>
            {usedGB.toFixed(2)} GB
          </span>
          <span className="text-sm text-gray-500">of {quotaGB} GB</span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className={`h-full ${getProgressColor()} transition-all duration-500 rounded-full`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">
          {percentage.toFixed(1)}% used
        </span>
        <span className="text-gray-500">
          {(quotaGB - usedGB).toFixed(2)} GB remaining
        </span>
      </div>

      {percentage >= 90 && (
        <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-sm text-red-800">
            ⚠️ Storage almost full! Consider upgrading your plan or deleting unused files.
          </p>
        </div>
      )}
    </div>
  );
}