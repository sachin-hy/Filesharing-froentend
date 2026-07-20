import React, { useState, useEffect } from 'react';
import { 
  Users, 
  File, 
  TrendingUp, 
  Clock, 
  Upload, 
  Share2, 
  UserPlus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import DashboardHeader from './DashboardHeader';
import TabLink from './TabLink';
import StorageUsageCard from './StorageUsageCard';
import { fetchRecentActivity, fetchTotalUsers, fetchTotalFiles ,fetchTotalUsersAndFiles } from '../../api/dashboardApi';
import {fetchSharedFilesWithInOrganisation} from "../../api/SharedFileListApi";

import { useAuth } from '../../context/AuthContext';



// ==================== MAIN DASHBOARD COMPONENT ====================
export default function Dashboard() {
  const navigate = useNavigate();
   
  const { user, tenant, loading, isAdmin } = useAuth();

  if(user === null) return (<div> user is null</div>)
  if(user.role === null) {return (<div>user role is null</div>)}else {console.log("user role = " , user.role)}
  

  // // console.log("tenant = " , tenant);
  // const [user, setUser] = useState({
  //   firstName: 'John',
  //   lastName: 'Doe',
  //   email: 'john.doe@techcorp.com',
  //   role:  'MEMBER'  //'TENANT_ADMIN'
  // });

  // const [tenant, setTenant] = useState({
  //   name: 'TechCorp',
  //   id: 1,
  // });

  // const [loading, setLoading] = useState(true);

  
  // let isAdmin = false;
  // if (user.role === 'TENANT_ADMIN' || user.role === 'ADMIN') {
  //   isAdmin = true;
  // }

  return (
    <div className="min-h-screen bg-gray-50">
      
      <DashboardHeader user={user} tenant={tenant} />

      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            
            <TabLink active={true}>
              <span className="mr-2">📊</span>
              Overview
            </TabLink>
            
            {/* Standard conditional rendering */}
            {isAdmin && (
              <TabLink onClick={() => navigate("/team")} >
                <span className="mr-2">👥</span>
                Team
              </TabLink>
            )}
            
            <TabLink onClick = {() => navigate("/file")} >
              <span className="mr-2">📁</span>
              Files
            </TabLink>
           
           
            {
              isAdmin && 
              ( <TabLink onClick = {() => navigate("/upgradeplan")}>
                 UpgradePlan
                </TabLink>
              )
            }
            
            
            {isAdmin && (
              <TabLink onClick={()=> navigate("/setting")}>
                <span className="mr-2">⚙️</span>
                Settings
              </TabLink>
            )}

          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {user.firstName}! 
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              {tenant.organisationName}
            </p>
          </div>

          {/* Storage Usage */}
          {loading ? (
            <SkeletonCard className="h-32" />
          ) : (
            <StorageUsageCard />
          )}

          {/* Stats Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <SkeletonCard className="h-28" />
              <SkeletonCard className="h-28" />
              <SkeletonCard className="h-28" />
            </div>
          ) : (
            <StatsGrid isAdmin={isAdmin} />
          )}

          {/* Recent Activity */}
          {loading ? (
            <SkeletonCard className="h-64" />
          ) : (
            <RecentActivity />
          )}

          {/* Quick Actions */}
          <QuickActions  isAdmin={isAdmin}/>
          {isAdmin && (
            <></>
          )}

        </div>
      </main>
    </div>
  );
}

// ==================== STATS GRID ====================
function StatsGrid(props) {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalFiles, setTotalFiles] = useState(0);
  const [maxUsers,setMaxUsers] = useState(0);



  useEffect( () => {
    
    async function getStatsData() {

      if (props.isAdmin === true) {
        try {
          const response = await fetchTotalUsersAndFiles();

          console.log("total files ", response.data.totalFiles);
          console.log("total users "  , response.data.totalUsers);

          setTotalUsers(response.data.totalUsers);
          setTotalFiles(response.data.totalFiles);
          setMaxUsers(response.data.maxUsers);
          
        } catch (error) {
          toast.error("Error while fetching users");
        }
      }else{
          try{
                const response = await fetchTotalFiles();
                setTotalFiles(response.data);
          }catch(error){
                toast.error("Error while fetching total files");
          }
      }
      // } else {
      //   try {
      //     const response = await fetchTotalFiles();
      //     setTotalFiles(response.data);
      //   } catch (error) {
      //     toast.error("Error while fetching total files");
      //   }
      // }
    }

    getStatsData();
  }, []);



  let displayUsers = totalUsers;
  // if (displayUsers === 0) {
  //   displayUsers = 12;
  // }

  let displayFiles = totalFiles;
  // if (displayFiles === 0) {
  //   displayFiles = 1247; 
  // }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {props.isAdmin && (
        <StatCard
          title="Team Members"
          value={displayUsers}
          max={maxUsers}
          icon={<Users className="w-6 h-6" />}
          color="blue"
        />
      )}

      <StatCard
        title="Total Files"
        value={displayFiles.toLocaleString()}
        icon={<File className="w-6 h-6" />}
        color="green"
      />

      {props.isAdmin && (
        <StatCard
          title="Active This Month"
          value={8}
          subtitle="members"
          icon={<TrendingUp className="w-6 h-6" />}
          color="purple"
        />
      )}

    </div>
  );
}

// ==================== STAT CARD ====================
function StatCard(props) {
  
  let bgColor = "bg-gray-50";
  let textColor = "text-gray-600";

  if (props.color === 'blue') {
    bgColor = "bg-blue-50";
    textColor = "text-blue-600";
  } else if (props.color === 'green') {
    bgColor = "bg-green-50";
    textColor = "text-green-600";
  } else if (props.color === 'purple') {
    bgColor = "bg-purple-50";
    textColor = "text-purple-600";
  } else if (props.color === 'orange') {
    bgColor = "bg-orange-50";
    textColor = "text-orange-600";
  }

  let iconClass = `w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${bgColor} ${textColor}`;

  return (
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
      <div className={iconClass}>
        {props.icon}
      </div>

      <h3 className="text-sm font-medium text-gray-600 mb-1">{props.title}</h3>

      <div className="flex items-baseline">
        {props.value === null ? (
          <span className="text-2xl font-bold text-gray-300">--</span>
        ) : (
          <span className="text-3xl font-bold text-gray-900">{props.value}</span>
        )}
        
        {props.max && (
          <span className="ml-2 text-sm text-gray-500">/ {props.max}</span>
        )}
        
        {props.subtitle && (
          <span className="ml-2 text-sm text-gray-500">{props.subtitle}</span>
        )}
      </div>
    </div>
  );
}



// ==================== RECENT ACTIVITY ====================
function RecentActivity() {
  const [recentActivity, setRecentActivity] = useState([]);
  const {isAdmin} = useAuth();


  useEffect(() => {
    async function loadActivity() {
      try {
      
       if(isAdmin){
        
         const data = await fetchSharedFilesWithInOrganisation();
         setRecentActivity(data.data);
       }else{
          const data = await fetchRecentActivity();
          setRecentActivity(data);
       }
       
      } catch (error) {
        toast.error("Failed to fetch recent activity");
        console.error("Error while fetching recent activity", error);
      }
    }

    loadActivity();
  }, []);
  //sharedByEmail



  const mockActivities = [
    { sharedId: 1, fileId: 101, sharedByEmail : '101@gmail.com', sharedByFullName: 'Sarah', fileName: 'Q4-Report.pdf', sharedAt: '22 mins ago' },
    { sharedId: 2, fileId: 102, sharedByEmail : '102@gmail.com', sharedByFullName: 'Mike', fileName: 'Design.fig', sharedAt: '15 mins ago' },
    { sharedId: 3, fileId: 103, sharedByEmail : '103@gmail.com',sharedByFullName: 'Alice', fileName: 'Projects', sharedAt: '1 hour ago' },
  ];

  console.log("recent activity = " , recentActivity.length);

  let dataToShow = recentActivity; //.length === 0 ? mockActivities : recentActivity;
  // if (recentActivity.length === 0) {
  //   dataToShow = mockActivities;
  // } else {
  //   dataToShow = recentActivity;
  // }

  

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center">
          <Clock className="w-5 h-5 mr-2 text-gray-600" />
          Recent Activity
        </h2>
      </div>

      <div className="space-y-4">
        {dataToShow.map(function(activity) {
          return (
            <ActivityItem key={activity.sharedId} activity={activity} />
          );
        })}
      </div>

       {
          recentActivity.length === 0 ? (<>No Activity</>) : ( <button className="w-full mt-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium disabled:text-gray-400 disabled:cursor-not-allowed">
             View All Activity
         </button>)
       }
     
    </div>
  );
}





// ==================== ACTIVITY ITEM ====================
function ActivityItem(props) {

  // const isAdmin = useAuth();

  return (
    <div className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
        <Share2 className="w-5 h-5 text-green-600" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-900">
          <span className="font-medium">{props.activity.sharedByFullName}</span>
          {' shared '}
          <span className="font-medium text-blue-600">"{props.activity.fileName}"</span>
          {' to '}
          { 
            // isAdmin && 
            <span className="font-medium text-blue-600">"{props.activity.sharedWithFullName}"</span>
          }
        </p>
        <p className="text-xs text-gray-500 mt-1">{props.activity.sharedAt}</p>
      </div>
    </div>
  );
}

// ==================== QUICK ACTIONS ====================
function QuickActions({isAdmin}) {
  const navigate = useNavigate();

  let buttonBaseClass = "flex items-center justify-center space-x-2 px-6 py-4 rounded-lg border-2 border-dashed transition-all font-medium";
  
  // We apply the active (online) styles directly now
  let inviteButtonClass = buttonBaseClass + " border-blue-300 text-blue-600 hover:border-blue-500 hover:bg-blue-50";
  let uploadButtonClass = buttonBaseClass + " border-green-300 text-green-600 hover:border-green-500 hover:bg-green-50";

  function handleInviteClick() {
    navigate("/invite");
  }

  function handleUploadClick() {
    navigate("/upload");
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {isAdmin && (
          <button
          onClick={handleInviteClick}
          className={inviteButtonClass}
        >
          <UserPlus className="w-5 h-5" />
          <span>Invite Team Member</span>
        </button>
        )}
        

        <button
          onClick={handleUploadClick}
          className={uploadButtonClass}
        >
          <Upload className="w-5 h-5" />
          <span>Upload File</span>
        </button>
      </div>
    </div>
  );
}

// ==================== SKELETON LOADER ====================
function SkeletonCard(props) {
  let cardClass = "bg-white rounded-lg shadow p-6 " + props.className;

  return (
    <div className={cardClass}>
      <div className="animate-pulse space-y-4">
        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        <div className="h-8 bg-gray-200 rounded w-1/2"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      </div>
    </div>
  );
}