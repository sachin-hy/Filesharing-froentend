


import React, { useState } from 'react';
import { Mail, Shield, User, X, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { inviteApi } from '../api/InviteModalApi';
import toast from 'react-hot-toast';


export default function InviteModal({ isOpen, onClose }) {

  
  const [emailText, setEmailText] = useState('');
  const [role, setRole] = useState('MEMBER');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' }); 

  if (!isOpen) return null;


  const handleSubmit = async (e) => {

    e.preventDefault();
    try{
        const res =  await inviteApi({emailText, role});

      
          setEmailText("");
          toast.success("Invitation Send Successfully");
        
    }catch(error){
       console.log(error);
         toast.error("error while sending invite,Try Again");
    }
    
  }


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
      {/* Modal Container */}
      <div className="w-full max-w-md overflow-hidden bg-white rounded-xl shadow-2xl transition-all border border-gray-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Mail className="w-5 h-5 text-blue-600" />
            Invite Team Members
          </h2>
          <button 
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
         {/* Status notifications for success and error */}
          {status.type === 'error' && (
            <div className="flex items-center gap-2 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{status.message}</span>
            </div>
          )}
          {status.type === 'success' && (
            <div className="flex items-center gap-2 p-3 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <span>{status.message}</span>
            </div>
          )}

          {/* Email Textarea Input */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">
              Email Addresses <span className="text-xs font-normal text-gray-400">(one per line)</span>
            </label>
            <textarea
              rows={4}
              value={emailText}
              onChange={(e) => setEmailText(e.target.value)}
              placeholder="sarah@techcorp.com&#10;mike@techcorp.com&#10;alice@techcorp.com"
              disabled={isLoading}
              className="w-full px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-mono resize-none disabled:bg-gray-50 disabled:text-gray-400"
            />
          </div>

          {/* Custom Role Selection (Radio Buttons styled like your drawing) */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">Role</label>
            <div className="flex items-center gap-6 p-3 border border-gray-200 rounded-lg bg-gray-50/50">
              
              {/* Member Option */}
              <label className="flex items-center gap-2.5 cursor-pointer select-none group">
                <input
                  type="radio"
                  name="role"
                  value="MEMBER"
                  checked={role === 'MEMBER'}
                  onChange={(e) => setRole(e.target.value)}
                  disabled={isLoading}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500/20 cursor-pointer"
                />
                <span className="flex items-center gap-1.5 text-sm font-medium text-gray-700 group-hover:text-gray-900">
                  <User className="w-4 h-4 text-gray-400" /> Member
                </span>
              </label>

              {/* Admin Option */}
              <label className="flex items-center gap-2.5 cursor-pointer select-none group">
                <input
                  type="radio"
                  name="role"
                  value="ADMIN"
                  checked={role === 'ADMIN'}
                  onChange={(e) => setRole(e.target.value)}
                  disabled={isLoading}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500/20 cursor-pointer"
                />
                <span className="flex items-center gap-1.5 text-sm font-medium text-gray-700 group-hover:text-gray-900">
                  <Shield className="w-4 h-4 text-gray-400" /> Admin
                </span>
              </label>

            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 outline-none focus:ring-2 focus:ring-gray-500/10 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center justify-center gap-2 px-5 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors min-w-[140px] disabled:bg-blue-400 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : (
                'Send Invitations'
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}