import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('customer');
    const navigate = useNavigate();
    
    // State to handle registration errors
    const [registrationErrorMessage, setRegistrationErrorMessage] = useState('');

    // State to toggle password visibility
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    // Function to handle registration form submission
    const handleRegistrationSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission behavior
        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password, role }),
            });
            const registrationResponseData = await response.json();
            
            if (response.ok) {
                // If registration is successful, redirect to login page
                navigate('/login');
            } else {
                // If registration fails, display the error message
                setRegistrationErrorMessage(registrationResponseData.message);
            }
        } catch (err) {
            setRegistrationErrorMessage('Registration failed');
        }
    };

    return (
        <div 
            className="flex items-center justify-center min-h-screen px-4 bg-cover bg-center relative"
            style={{ backgroundImage: `url(/src/assets/auth_background.png)` }}
        >
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

            <div className="px-8 py-6 text-left bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl w-full max-w-md relative z-10 border border-white/50">
                <h3 className="text-3xl font-playfair font-bold text-center text-primary mb-4">Create Account</h3>
                <form onSubmit={handleRegistrationSubmit}>
                    <div className="mt-4">
                        <div>
                            <label className="block font-bold text-text-main font-poppins" htmlFor="username">Username</label>
                            <input type="text" placeholder="Choose a username"
                                className="w-full px-4 py-3 mt-1 border border-gray-200 rounded-full focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white/50"
                                value={username} onChange={(e) => setUsername(e.target.value)} required />
                        </div>
                        <div className="mt-4">
                            <label className="block font-bold text-text-main font-poppins" htmlFor="password">Password</label>
                            <div className="relative">
                                <input 
                                    type={isPasswordVisible ? "text" : "password"} 
                                    placeholder="Create a password"
                                    className="w-full px-4 py-3 mt-1 border border-gray-200 rounded-full focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white/50"
                                    value={password} onChange={(e) => setPassword(e.target.value)} required 
                                />
                                <button 
                                    type="button"
                                    onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 pt-1 text-gray-500 hover:text-primary focus:outline-none"
                                >
                                    {isPasswordVisible ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a9.043 9.043 0 012.118-.354c2.812 0 5.28 1.402 7.202 3.518-.01.077-.024.152-.042.226m-12.01 12.012l10.999-10.998" />
                                        </svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>
                        <div className="mt-4">
                            <label className="block font-bold text-text-main font-poppins" htmlFor="role">Role</label>
                            <div className="relative">
                                <select
                                    className="w-full px-4 py-3 mt-1 border border-gray-200 rounded-full focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white/50 appearance-none"
                                    value={role} onChange={(e) => setRole(e.target.value)}>
                                    <option value="customer">Customer</option>
                                    <option value="admin">Admin</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 pt-2 text-gray-700">
                                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                                </div>
                            </div>
                        </div>
                        {registrationErrorMessage && <p className="text-red-500 text-sm mt-3 text-center">{registrationErrorMessage}</p>}
                        <div className="flex flex-col items-center justify-between mt-6">
                            <button className="w-full px-6 py-3 text-white font-bold bg-[#82481f] hover:bg-[#5d3315] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-95 border border-white/20">Register</button>
                            <div className="mt-4 text-sm text-gray-800 font-medium">
                                Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign in</Link>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
