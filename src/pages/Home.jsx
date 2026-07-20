import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Upload, Activity, Layers, Check, FolderLock } from 'lucide-react';
import toast from 'react-hot-toast';
import { fetchPlans } from '../api/HomeApi';
import logo from '../assets/icon.png';


// Hardcoded fallback array updated to include all 4 backend enum specifications
const demoPricingPlans = [
  {
    enumName: "FREE",
    name: "Free Plan",
    price: "$0",
    quota: "1 GB",
    users: "Up to 5 users",
    desc: "good for testing the project"
  },
  {
    enumName: "BASIC",
    name: "Basic Plan",
    price: "$29",
    quota: "5 GB",
    users: "Up to 25 users",
    desc: "for small business"
  },
  {
    enumName: "PREMIUM",
    name: "Premium Plan",
    price: "$99",
    quota: "10 GB",
    users: "Up to 50 users",
    desc: "for bigger teams"
  },
  {
    enumName: "ENTERPRISE",
    name: "Enterprise Plan",
    price: "$20",
    quota: "500 GB",
    users: "Up to 200 users",
    desc: "for large scale systems"
  }
];

export default function Home() {
  const navigate = useNavigate();

  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiPricingPlans, setApiPricingPlans] = useState([]);

  useEffect(() => {
    const loadPlans = async () => {
      try {
        const data = await fetchPlans();
        setApiPricingPlans(data);
      } catch (error) {
        toast.error("error while fetching plans");
      }
    };

    loadPlans();
  }, []);

  const pricingPlans = apiPricingPlans.length === 0 ? demoPricingPlans : apiPricingPlans;

  function handleSubmit(e) {
    e.preventDefault();
    console.log("token entered =", token);

    if (token === "") {
      alert("please enter a token");
      return;
    }

    toast.success("token submitted");
    navigate(`/register/invite/member/${token}`);
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* navbar */}
      <div className="bg-white shadow p-4 flex justify-between items-center">
        <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
          <img src = {logo} alt="logo" className="w-1/2 h-1/2 mr-2" />
          <span className="text-xl font-bold">CloudVault</span>
        </div>

        <div>
          <button onClick={() => navigate("/login")} className="mr-4 text-gray-700 cursor-pointer">
            Sign In
          </button>
          <button onClick={() => navigate("/register/tenant")} className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer">
            Register Organization
          </button>
        </div>
      </div>

      {/* Hero section banner */}
      <div className="text-center p-10">
        <h1 className="text-4xl font-bold mb-4">Multi Tenant File Storage System</h1>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Deploy dedicated business workspaces in seconds. Manage complex multipart asset tracks 
          with enterprise-grade logging and automated quota enforcement.
        </p>
        <button onClick={() => navigate("/register/tenant")} className="bg-black text-white px-6 py-2 rounded mr-2 cursor-pointer">
          Create a Workspace
        </button>
        <a href="#join" className="text-blue-600 ml-2 hover:underline">Have an invite? Join here</a>
      </div>

      {/* features section - written manually instead of map */}
      <div className="bg-white p-10">
        <h2 className="text-2xl font-bold text-center mb-8">System Modules</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">

          <div className="flex p-4 border rounded bg-gray-50">
            <Layers className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0" />
            <div>
              <h3 className="font-bold">Separate Workspace</h3>
              <p className="text-sm text-gray-600">Every company that signs up gets its own space so data doesnt mix with others.</p>
            </div>
          </div>

          <div className="flex p-4 border rounded bg-gray-50">
            <Upload className="w-6 h-6 text-green-600 mr-3 flex-shrink-0" />
            <div>
              <h3 className="font-bold">Chunk Upload</h3>
              <p className="text-sm text-gray-600">Big files get uploaded in small parts so it doesnt fail in between.</p>
            </div>
          </div>

          <div className="flex p-4 border rounded bg-gray-50">
            <Activity className="w-6 h-6 text-purple-600 mr-3 flex-shrink-0" />
            <div>
              <h3 className="font-bold">Activity Log</h3>
              <p className="text-sm text-gray-600">All actions like upload, delete, download get saved in a log table.</p>
            </div>
          </div>

          <div className="flex p-4 border rounded bg-gray-50">
            <Shield className="w-6 h-6 text-red-600 mr-3 flex-shrink-0" />
            <div>
              <h3 className="font-bold">Safe Sharing</h3>
              <p className="text-sm text-gray-600">Files can be shared using a link that expires after some time.</p>
            </div>
          </div>

        </div>
      </div>

    
      <div id="join" className="p-10 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">

        <div className="bg-white border rounded p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-lg mb-2">Register Your Organization</h3>
            <p className="text-sm text-gray-600 mb-4">If you are an admin, create your company account here.</p>
          </div>
          <button onClick={() => navigate("/register/tenant")} className="bg-blue-600 text-white px-4 py-2 rounded w-full cursor-pointer">
            Create Tenant Account
          </button>
        </div>

        <div className="bg-white border rounded p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-lg mb-2">Have a token?</h3>
            <p className="text-sm text-gray-600 mb-4">If your admin gave you a token, paste it below.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="enter token here"
              className="border w-full p-2 mb-2 rounded"
            />
            <button type="submit" className="bg-gray-800 text-white px-4 py-2 rounded w-full cursor-pointer">
              Join Team
            </button>
          </form>
        </div>

      </div>

      {/* pricing section */}
      <div className="bg-gray-200 p-10">
        <h2 className="text-2xl font-bold text-center mb-8">System Plan Scalability</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {pricingPlans.map((plan) => {
            return (
            
              <div key={plan.enumName} className="bg-white border rounded p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{plan.name}</h3>
                  <p className="text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">PlanType.{plan.enumName}</p>
                  <p className="text-3xl font-black text-blue-600 my-2">{plan.price}<span className="text-xs text-gray-400 font-normal"> /month</span></p>
                  <p className="text-sm text-gray-600 mb-4 min-h-[40px] italic">"{plan.desc}"</p>

                  <hr className="my-3 border-gray-100" />

                  <p className="text-sm flex items-center mb-1 text-gray-700">
                    <Check className="w-4 h-4 text-green-500 mr-1 flex-shrink-0" /> {plan.quota} storage
                  </p>
                  <p className="text-sm flex items-center mb-4 text-gray-700">
                    <Check className="w-4 h-4 text-green-500 mr-1 flex-shrink-0" /> {plan.users}
                  </p>
                </div>

                <button onClick={() => navigate("/register/tenant")} className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded w-full transition-colors cursor-pointer mt-4">
                  Select
                </button>
              </div>
            )
          })}
        </div>
      </div>

     
      <div className="text-center p-6 text-xs text-gray-400 border-t bg-white">
        CloudVault — Developed as a Normalized Multi-Tenant DBMS Project Component.
      </div>

    </div>
  );
}