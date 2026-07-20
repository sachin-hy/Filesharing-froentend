import axiosInstance from "../api/axios";

export const inviteApi = async ({ emailText, role}) => {
  


  const emailList = emailText
    .split('\n')
    .map(email => email.trim())
    .filter(email => email.length > 0 && email.includes('@'));


  try {
    
    await axiosInstance.post('/api/private/invitations/send', {
      emails: emailList,
      role: role
    });

    
    return {success : true};

  } catch (error) {
    
     console.log("error = " , error);
     throw error;

  }
};