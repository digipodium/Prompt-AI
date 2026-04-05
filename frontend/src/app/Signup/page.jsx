'use client';
import axios from 'axios';
import { useFormik } from 'formik';
import React from 'react';
import toast from 'react-hot-toast';
import * as Yup from 'yup';
import { useRouter } from 'next/navigation';

// 1. Validation Schema
const SignupSchema = Yup.object().shape({
  Firstname: Yup.string().min(2, 'Too Short!').required('First Name is required'),
  Lastname: Yup.string().min(2, 'Too Short!').required('Last Name is required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(4, "Min 4 characters").required("Required"),
  confirmPassword: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
});

const Signup = () => {
  const router = useRouter();

  const signupForm = useFormik({
    initialValues: {
      Firstname: '', 
      Lastname: '',  
      email: '',
      password: '',
      confirmPassword: ''
    },
    validationSchema: SignupSchema,
    onSubmit: (values, { resetForm }) => {
      const { confirmPassword, ...dataToSend } = values;
      
      axios.post('http://localhost:5000/api/users/register', dataToSend)
        .then((result) => {
          toast.success("Account created successfully! 🎉");
          resetForm();
          router.push('/login');
        }).catch((err) => {
          console.error(err);
          toast.error(err.response?.data?.message || "Registration failed ❌");
        });
    }
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#020617] p-4 font-sans text-slate-100">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-xl border border-blue-500/20 rounded-3xl shadow-2xl w-full max-w-md p-8">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Join <span className="text-blue-400">PromptAI</span>
          </h1>
          <p className="text-sm text-slate-400 mt-2">Start your AI engineering journey today</p>
        </div>

        <form onSubmit={signupForm.handleSubmit} className="space-y-5">
          {/* Name Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">First Name</label>
              <input
                name="Firstname"
                type="text"
                placeholder="Bhoomi"
                onChange={signupForm.handleChange}
                value={signupForm.values.Firstname}
                className="p-3 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-blue-500 transition-all placeholder:text-slate-700 text-white"
              />
              {signupForm.touched.Firstname && signupForm.errors.Firstname && (
                <p className="text-[10px] text-blue-400 mt-1 font-medium">{signupForm.errors.Firstname}</p>
              )}
            </div>
            
            <div className="flex flex-col">
              <label className="text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Last Name</label>
              <input
                name="Lastname"
                type="text"
                placeholder="Agarwal"
                onChange={signupForm.handleChange}
                value={signupForm.values.Lastname}
                className="p-3 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-blue-500 transition-all placeholder:text-slate-700 text-white"
              />
              {signupForm.touched.Lastname && signupForm.errors.Lastname && (
                <p className="text-[10px] text-blue-400 mt-1 font-medium">{signupForm.errors.Lastname}</p>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="example@mail.com"
              onChange={signupForm.handleChange}
              value={signupForm.values.email}
              className="p-3 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-blue-500 transition-all placeholder:text-slate-700 text-white"
            />
            {signupForm.touched.email && signupForm.errors.email && (
              <p className="text-[10px] text-blue-400 mt-1 font-medium">{signupForm.errors.email}</p>
            )}
          </div>

          {/* Password Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Password</label>
              <input
                name="password"
                type="password"
                placeholder="••••"
                onChange={signupForm.handleChange}
                value={signupForm.values.password}
                className="p-3 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-blue-500 transition-all placeholder:text-slate-700 text-white"
              />
              {signupForm.touched.password && signupForm.errors.password && (
                <p className="text-[10px] text-blue-400 mt-1 font-medium">{signupForm.errors.password}</p>
              )}
            </div>
            <div className="flex flex-col">
              <label className="text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Confirm</label>
              <input
                name="confirmPassword"
                type="password"
                placeholder="••••"
                onChange={signupForm.handleChange}
                value={signupForm.values.confirmPassword}
                className="p-3 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-blue-500 transition-all placeholder:text-slate-700 text-white"
              />
              {signupForm.touched.confirmPassword && signupForm.errors.confirmPassword && (
                <p className="text-[10px] text-blue-400 mt-1 font-medium">{signupForm.errors.confirmPassword}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/40 transition-all transform active:scale-95 uppercase tracking-wider mt-2"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-slate-500 text-sm mt-8 border-t border-slate-800 pt-6">
          Already a member? <a href="/login" className="text-blue-400 font-bold hover:text-blue-300 transition-colors">Log in</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;