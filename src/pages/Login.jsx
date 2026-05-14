import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/users/login`, { email, password });
      localStorage.setItem('token', res.data.token);
      toast.success('Welcome back, Alisha!');
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error('Invalid Credentials');
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-lightBg dark:bg-darkBg">
      <form onSubmit={handleLogin} className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Admin <span className="text-accent-cyan">Access</span></h2>
        <input 
          type="email" placeholder="Email" 
          className="w-full p-3 mb-4 rounded-lg bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 ring-accent-cyan"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password" placeholder="Password" 
          className="w-full p-3 mb-6 rounded-lg bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 ring-accent-cyan"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full py-3 bg-accent-cyan text-white font-bold rounded-lg hover:opacity-90 transition-all">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;