import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function RegisterTenant() {
  const { registerTenant } = useAuth(); // Ensure you add this to AuthContext
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    subdomain: '',
    organisationName: '',
    description: '',
    firstName: '',
    lastName: '',
    adminEmail: '',
    password: '',
    phone: '',
    jobTitle: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const result = await registerTenant(formData);
    
    if (result.success) {
      toast.success("Registration successful!");
      navigate('/login');
    } else {
      toast.error(result.error || "Registration failed");
    }
    setLoading(false);
  };

  

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Register Organization</h2>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
         
          {[
            { label: "Name", name: "name", type: "text" },
            { label: "Subdomain", name: "subdomain", type: "text" },
            { label: "Organisation Name", name: "organisationName", type: "text" },
            { label: "Job Title", name: "jobTitle", type: "text" },
            { label: "First Name", name: "firstName", type: "text" },
            { label: "Last Name", name: "lastName", type: "text" },
            { label: "Admin Email", name: "adminEmail", type: "email" },
            { label: "Password", name: "password", type: "password" },
            { label: "Phone", name: "phone", type: "tel" },
            { label: "Description", name: "description", type: "text", className: "md:col-span-2" }
          ].map((field) => (
            <div key={field.name} className={field.className || ""}>
              <label className="block text-sm font-medium text-gray-700">{field.label}</label>
              <input
                name={field.name}
                type={field.type}
                required
                value={formData[field.name]}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Registering...' : 'Register Organization'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          Already have an account? <Link to="/login" className="text-blue-600">Login</Link>
        </p>
      </div>
    </div>
  );
}