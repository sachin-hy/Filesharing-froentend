import React, { useState } from 'react';
import { User, Shield, Mail, Trash2, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { fetchTeamMembers } from '../api/TeamManagementApi';
import {useEffect} from 'react';


// ==================== MAIN TEAM COMPONENT ====================
export default function TeamManagement() {
  
  const navigate = useNavigate();
  
  const [teamMembers,setTeamMembers] = useState([]);

  useEffect(() => {
     
     const getTeamMembers = async () => {

       try{
            const response = await fetchTeamMembers();

            setTeamMembers(response.data);
       }catch(error)
       {
          console.log("error while fetching team members");
       }
      
     }

     getTeamMembers();

  },[]);




  // const [teamMembers, setTeamMembers] = useState([
  //   { id: 1, fullName: 'John Doe', email: 'john@techcorp.com', role: 'TENANT_ADMIN', status: 'Active' },
  //   { id: 2, fullName: 'Sarah Smith', email: 'sarah@techcorp.com', role: 'MEMBER', status: 'Active' },
  //   { id: 3, fullName: 'Mike Johnson', email: 'mike@techcorp.com', role: 'MEMBER', status: 'Pending' },
  // ]);



  function handleInviteClick() {
    navigate("/invite"); 
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      
      {/* Page Header */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <button className = " cursor-pointer bg-bule w-2 h-2"  onClick={() => navigate(-1)}>Back</button>
          <h1 className="text-2xl font-bold text-gray-900">Team Management</h1>
          <p className="text-sm text-gray-600 mt-1">Manage your team members and their account permissions here.</p>
        </div>
        
        <button 
          onClick={handleInviteClick}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium transition-colors"
        >
          <UserPlus className="w-4 h-4" />
          <span>Invite Member</span>
        </button>
      </div>

   
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <ul className="divide-y divide-gray-100">
          
       
          {teamMembers.map(function(member) {
            return (
              <TeamMemberRow key={member.id} member={member} />
            );
          })}

        </ul>
      </div>

    </div>
  );
}

// ==================== INDIVIDUAL MEMBER ROW ====================
function TeamMemberRow(props) {
  
 
  let roleText = "Member";
  let roleColorClass = "bg-gray-100 text-gray-600";
  let RoleIcon = User;

  if (props.member.role === 'TENANT_ADMIN') {
    roleText = "Admin";
    roleColorClass = "bg-purple-100 text-purple-700";
    RoleIcon = Shield;
  }


  let statusColorClass = "text-green-600"; 
  if (props.member.status === 'Pending') {
    statusColorClass = "text-orange-500";
  }

 
  function handleRemoveUser() {
    toast.error("Removed " + props.member.fullName + " from the team.");
  }

  // function handleResendInvite() {
  //   toast.success("Invite resent to " + props.member.email);
  // }

  return (
    <li className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors group">
      
      
      <div className="flex items-center space-x-4">
        
   
        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
          {props.member.fullName.charAt(0)}
        </div>
        
        <div>
          <p className="text-sm font-bold text-gray-900 flex items-center space-x-2">
            <span>{props.member.fullName}</span>
            
          
            <span className={`text-[10px] px-2 py-0.5 rounded-full flex items-center space-x-1 ${roleColorClass}`}>
              <RoleIcon className="w-3 h-3" />
              <span>{roleText}</span>
            </span>
          </p>
          
          <div className="flex items-center space-x-2 mt-1">
            <Mail className="w-3 h-3 text-gray-400" />
            <span className="text-xs text-gray-500">{props.member.email}</span>
            <span className="text-gray-300">•</span>
            <span className={`text-xs font-medium ${statusColorClass}`}>
              {props.member.status}
            </span>
          </div>
        </div>
      </div>

    
      <div className="flex items-center space-x-2">
        
    
        {/* {props.member.status === 'Pending' && (
          <button 
            onClick={handleResendInvite}
            className="text-xs font-medium text-blue-600 hover:text-blue-800 px-3 py-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          >
            Resend Invite
          </button>
        )} */}

   
        <button 
          onClick={handleRemoveUser}
          className="cursor-pointer opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
          title="Remove User"
        >
          <Trash2 className="w-4 h-4" />
        </button>

      </div>
    </li>
  );
}