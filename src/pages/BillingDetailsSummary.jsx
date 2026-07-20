import React from 'react';
import { Calendar, CreditCard, RefreshCw } from 'lucide-react';

export function BillingDetailsSummary({ planName, expiryDate, onRenewClick }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm max-w-xl">
      <h3 className="text-base font-bold text-gray-900 mb-4">Subscription Overview</h3>
      
      <div className="space-y-4">
        
      
        <div className="flex justify-between items-center pb-3 border-b border-gray-100">
          <span className="text-sm text-gray-500 font-medium">Current Plan</span>
          <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider text-xs">
            {planName}
          </span>
        </div>

        
        <div className="flex justify-between items-center pb-3 border-b border-gray-100">
          <span className="text-sm text-gray-500 font-medium flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-gray-400" /> Expiration Date
          </span>
          <span className="text-sm font-semibold text-gray-800">
            {expiryDate ? new Date(expiryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : "N/A"}
          </span>
        </div>

        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500 font-medium flex items-center gap-1.5">
            <CreditCard className="w-4 h-4 text-gray-400" /> Renewal Status
          </span>
          
        
          <button
            onClick={onRenewClick}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-all shadow-sm shadow-emerald-100 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Renew Plan
          </button>
        </div>

      </div>
    </div>
  );
}