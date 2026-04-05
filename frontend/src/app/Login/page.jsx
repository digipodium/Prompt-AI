'use client';
import axios from 'axios';
import { useFormik } from 'formik';
import React from 'react';
import toast from 'react-hot-toast';
import * as Yup from 'yup';
import { useRouter } from 'next/navigation';

// 1. Validation Schema
const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().required("Password is required")
});

const Login = () => {
  const router = useRouter();

  // 2. Formik Initialization
  const loginForm = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validationSchema: LoginSchema,
    onSubmit: async (values) => {
      try {
        const response = await axios.post('http://localhost:5000/api/users/login', values);
        
        if (response.status === 200) {
          toast.success("Welcome Back! 🚀");
          
          const { token, user } = response.data;
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));
          
          // Dashboard par redirect karein
          router.push('/dashboard'); 
        }
      } catch (err) {
        console.error("Error:", err);
        toast.error(err.response?.data?.message || "Invalid Email or Password ❌");
      }
    }
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#020617] p-4 font-sans text-slate-100">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-900/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-xl border border-blue-500/20 rounded-3xl shadow-2xl w-full max-w-md p-6 md:p-10">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome to <span className="text-blue-400">PromptAI</span>
          </h1>
          <p className="text-sm text-slate-400 mt-2">Enter your credentials to continue your journey</p>
        </div>

        <form onSubmit={loginForm.handleSubmit} className="space-y-6">
          {/* Email Field */}
          <div className="flex flex-col">
            <label className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="name@example.com"
              onChange={loginForm.handleChange}
              value={loginForm.values.email}
              className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-blue-500 transition-all placeholder:text-slate-700 text-white"
            />
            {loginForm.touched.email && loginForm.errors.email && (
              <p className="text-[10px] text-blue-400 mt-1 font-medium">{loginForm.errors.email}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="flex flex-col">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
              <a href="#" className="text-[10px] text-blue-400 hover:text-blue-300 transition-colors">Forgot?</a>
            </div>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              onChange={loginForm.handleChange}
              value={loginForm.values.password}
              className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-blue-500 transition-all placeholder:text-slate-700 text-white"
            />
            {loginForm.touched.password && loginForm.errors.password && (
              <p className="text-[10px] text-blue-400 mt-1 font-medium">{loginForm.errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/40 transition-all transform active:scale-95 uppercase tracking-wider"
          >
            Sign In
          </button>
        </form>

        <div className="mt-10 text-center border-t border-slate-800 pt-6">
          <p className="text-slate-400 text-sm">
            Don't have an account? <a href="/register" className="text-blue-400 font-bold hover:text-blue-300 transition-colors">Register now</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;