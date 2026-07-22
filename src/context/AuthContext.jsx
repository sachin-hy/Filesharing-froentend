import axiosInstance from "../api/axios";
import { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';



export const AuthContext = createContext();

export const AuthProvider = ({children}) =>{

   const [user, setUser] = useState(null);
   const [tenant, setTenant] = useState(null);
   const [loading, setLoading] = useState(true);
   const [isAdmin,setIsAdmin] = useState(false);

   useEffect(() => {
   
    const token = localStorage.getItem('accessToken');
    const userData = localStorage.getItem('user');
    const tenantData = localStorage.getItem('tenant');
    

    if (token && userData) {
      setUser(JSON.parse(userData));
      setTenant(JSON.parse(tenantData));
 
      const role = JSON.parse(userData).role;

      if(role === "TENANT_ADMIN" || role === "ADMIN"){
           setIsAdmin(true);
      }
      

    }
    setLoading(false);
   }, []);


    
   const login = async (email, password) => {
    try {
      const response = await axiosInstance.post('/api/public/login', { email, password });

      const { accessToken, user, tenant } = response.data;

      if(user.role === "TENANT_ADMIN" || user.role === "ADMIN") {
        setIsAdmin(true);
      }else{
        setIsAdmin(false);
      }


      console.log("access token = " , accessToken);
      console.log("user = " , user);
      console.log("tenant = " , tenant);
      console.log("is Admin = " , isAdmin);
      
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('tenant', JSON.stringify(tenant));
      localStorage.setItem('tenantId', tenant.id);

      setUser(user);
      setTenant(tenant);
     
      return { success: true };

    } catch (error) {
      console.log("error = " , error);
      return { 
        success: false, 
        error: error.response?.data?.message || 'Login failed' 
      };
    }
  };




  const registerInvitation = async (registerInvitation,token) =>{
        
    try{
         const response = await axiosInstance.post(`/api/public/invitation/register/${token}`, registerInvitation);
         
         toast.success("Registration Successfull");
         
         return {succes: true};

    }catch(error)
    {
        throw error;
    }
  }



  const registerTenant = async (registrationTenant) => {

    try{
        const response = await axiosInstance.post('/api/public/register/tenant', registrationTenant);
         
        toast.success("Registration Successfull");
       
        return {
          success : true
        }
        
    }catch(error)
    {
        return { 
          success: false, 
          error: error.response?.data?.message || 'Registration failed' 
        };
    }
  }


  const logout = () => {
    localStorage.clear();
    setUser(null);
    setTenant(null);

    toast.success("LogOut Successfull");
    
  }


  return (
    <AuthContext.Provider 
    value = {{
        isAdmin,
        user, 
      tenant, 
      loading, 
      login, 
      logout, 
      registerTenant,
      registerInvitation
    }}>
        {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  return useContext(AuthContext);
};