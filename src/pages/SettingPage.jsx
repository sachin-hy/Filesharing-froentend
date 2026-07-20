
import { BillingDetailsSummary } from "./BillingDetailsSummary";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { User, CreditCard, Shield, ArrowLeft, Calendar } from 'lucide-react';


export default function SettingPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile'); // Default active window state

   const {tenant, user, isAdmin}  = useAuth();
   
   const tenantInfo = tenant || {}; 
  const planName = tenantInfo.planType || "FREE";
  const expiryDate = tenantInfo.subscriptionEndsAt || null;


  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        
      
        <button 
          onClick={() => navigate("/dashboard")}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Workspace Dashboard
        </button>

        <h1 className="text-2xl font-black text-gray-900 tracking-tight mb-8">Account Settings</h1>

        
        <div className="grid md:grid-cols-4 gap-8 items-start">
          
        
          <div className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all text-left cursor-pointer ${
                activeTab === 'profile' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <User className="w-4.5 h-4.5" /> Account Profile
            </button>
            { isAdmin && 
            <button
              onClick={() => setActiveTab('billing')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all text-left cursor-pointer ${
                activeTab === 'billing' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <CreditCard className="w-4.5 h-4.5" /> Plan & Billing
            </button>
            }
            <button
              onClick={() => setActiveTab('security')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all text-left cursor-pointer ${
                activeTab === 'security' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <Shield className="w-4.5 h-4.5" /> Security Access
            </button>
          </div>

         <div className="md:col-span-3">
            
            {activeTab === 'billing' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Plan and Limits Summary</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Track your cloud allocations, tier metadata, and automatic expiration boundaries.</p>
                </div>

                <BillingDetailsSummary 
                  planName={planName}
                  expiryDate={expiryDate}
                  onRenewClick={() => navigate("/upgradeplan")}
                />

               
                <div className="max-w-xl p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-center justify-between gap-4">
                  <div className="text-xs text-blue-900 font-medium">Need bigger file size streams or more team slots?</div>
                  <button 
                    onClick={() => navigate("/upgradeplan")}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-sm shadow-blue-100 whitespace-nowrap"
                  >
                    Change Plan Tier
                  </button>
                </div>
              </div>
            )}

           
            {activeTab === 'profile' && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-base font-bold text-gray-900 mb-1">Profile Details</h3>
                <p className="text-xs text-gray-400 mb-4">Logged in as: <strong className="text-gray-700">{user?.email || "User"}</strong></p>
              </div>
            )}

            
            {activeTab === 'security' && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-base font-bold text-gray-900 mb-1">Security Settings</h3>
                <p className="text-xs text-gray-400">Manage encryption vectors and token credentials.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}