import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ShieldCheck, Zap, Building2, Crown, Sparkles } from 'lucide-react';
import axiosInstance from  '../api/axios'
import { toast } from 'react-hot-toast';

export default function UpgradePlanPage() {
  const [loadingPlan, setLoadingPlan] = useState(null);
  const navigate = useNavigate();

  
  const plans = [
    {
      key: "FREE",
      displayName: "Free",
      priceMonthly: 0,
      storage: "10 GB",
      users: "5 Members",
      level: 0,
      icon: <Sparkles className="w-5 h-5 text-gray-400" />,
      colorClass: "border-gray-200 opacity-70",
      buttonText: "Current Plan",
      isCurrent: true 
    },
    {
      key: "BASIC",
      displayName: "Basic",
      priceMonthly: 19,
      storage: "50 GB",
      users: "20 Members",
      level: 1,
      icon: <Zap className="w-5 h-5 text-blue-500 fill-blue-100" />,
      colorClass: "border-blue-400 shadow-sm",
      buttonText: "Upgrade to Basic",
      isCurrent: false
    },
    {
      key: "PREMIUM",
      displayName: "Premium",
      priceMonthly: 49,
      storage: "100 GB",
      users: "50 Members",
      level: 2,
      icon: <Crown className="w-5 h-5 text-amber-500 fill-amber-100" />,
      colorClass: "border-2 border-amber-500 shadow-xl relative md:-translate-y-2",
      badge: "Most Popular",
      buttonText: "Upgrade to Premium",
      isCurrent: false
    },
    {
      key: "ENTERPRISE",
      displayName: "Enterprise",
      priceMonthly: 149,
      storage: "500 GB",
      users: "200 Members",
      level: 3,
      icon: <Building2 className="w-5 h-5 text-purple-600" />,
      colorClass: "border-purple-600 shadow-sm",
      buttonText: "Upgrade to Enterprise",
      isCurrent: false
    }
  ];



  const handleUpgrade = async (planKey) => {
    setLoadingPlan(planKey);

    try { 
        const response = await axiosInstance.put("/api/private/tenant/upgrade", {
           planType: planKey
        });
      
      toast.success(response.data || `Workspace successfully upgraded!`);
      navigate("/dashboard");
      
    } catch (error) {

      console.error("Upgrade action failed:", error.response.data);

      const errorMsg = error.response?.data.message || "Something went wrong during allocation.";
      toast.error(errorMsg);
    } finally {
      setLoadingPlan(null);
    }
  };





  return (
    <div className="max-w-7xl mx-auto px-4 py-10 bg-gray-50/50 min-h-screen font-sans">
      
     
      <div className="text-center mb-16">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
          Scale your workspace platform limits
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-base text-gray-500">
          Select a data plan engineered to fit your current team size and storage constraints.
        </p>
      </div>

      
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch max-w-6xl mx-auto">
        {plans.map((plan) => (
          <div 
            key={plan.key} 
            className={`bg-white rounded-2xl border p-6 flex flex-col justify-between transition-all duration-200 ${plan.colorClass}`}
          >
           
            {plan.badge && (
              <span className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/2 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm">
                {plan.badge}
              </span>
            )}

            <div>
        
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-base font-bold text-gray-900">{plan.displayName}</h3>
                {plan.icon}
              </div>

              
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-gray-900">${plan.priceMonthly}</span>
                <span className="text-xs text-gray-400">/mo</span>
              </div>
              <p className="text-[11px] text-gray-400 mt-0.5">Plan Level {plan.level}</p>
              
              <ul className="mt-6 space-y-3.5 text-xs text-gray-600">
                <li className="flex items-center gap-2 font-medium text-gray-900">
                  <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" /> 
                  {plan.storage} awsS3 Storage
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-500" /> 
                  Max {plan.users} Capacity
                </li>
                <li className="flex items-center gap-2 text-gray-400">
                  <Check className="w-3.5 h-3.5 text-gray-300" /> 
                  Multi-tenant isolation layer
                </li>
              </ul>
            </div>

            <button 
              onClick={() => handleUpgrade(plan.key)}
              disabled={plan.isCurrent || loadingPlan !== null}
              className={`mt-8 w-full py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                plan.isCurrent 
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                  : plan.key === "PREMIUM"
                    ? "bg-amber-500 hover:bg-amber-600 text-white shadow-md shadow-amber-100"
                    : "bg-gray-900 hover:bg-gray-800 text-white shadow-sm"
              } disabled:opacity-50`}
            >
              {loadingPlan === plan.key ? "Processing..." : plan.buttonText}
            </button>
          </div>
        ))}
      </div>

       <p className="text-center text-xs text-gray-400 mt-16 flex items-center justify-center gap-1">
        <ShieldCheck className="w-4 h-4 text-gray-400" /> Quota values seamlessly provisioned live across your active organization workspace.
      </p>

    </div>
  );
}