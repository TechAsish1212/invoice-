// import React from "react";
// import { Link } from "react-router-dom";

// const Login = () => {
//   return (
// <div className="flex min-h-screen bg-slate-900">
//   {/* Left Side */}
//   <div className="hidden lg:flex w-1/2 bg-[#3E9E8C] text-white flex-col justify-center items-center px-12">
//     <h1 className="text-4xl font-bold mb-4 font-display">Welcome Back!</h1>
//     <p className="text-lg text-gray-100 text-center leading-relaxed">
//       Log in to continue managing your business efficiently with AI-powered invoicing.
//     </p>
//   </div>

//   {/* Right Side */}
//   <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-10">
//     <div className="w-full max-w-md bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-700">
//       <h2 className="text-3xl font-bold text-[#3E9E8C] mb-6 text-center font-display">
//         Login to Your Account
//       </h2>

//       <form className="space-y-5">
//         <div>
//           <label className="block mb-2 text-gray-300 font-medium">Email</label>
//           <input
//             type="email"
//             value={formData.email} 
//             placeholder="Enter your email"
//             autoComplete="off"
//             className="w-full border border-slate-600 bg-slate-700 text-gray-200 rounded-md px-4 py-2 focus:outline-none focus:border-[#3E9E8C] focus:ring-1 focus:ring-[#3E9E8C] transition"
//           />
//         </div>

//         <div>
//           <label className="block mb-2 text-gray-300 font-medium">Password</label>
//           <input
//             type="password"
//             placeholder="Enter your password"
//             className="w-full border border-slate-600 bg-slate-700 text-gray-200 rounded-md px-4 py-2 focus:outline-none focus:border-[#3E9E8C] focus:ring-1 focus:ring-[#3E9E8C] transition"
//           />
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-[#3E9E8C] text-white py-2.5 rounded-md font-semibold hover:bg-[#2d7a6a] transition duration-200 shadow-md hover:shadow-[#3E9E8C]/30"
//         >
//           Login
//         </button>
//       </form>

//       <p className="text-center mt-6 text-gray-400 text-sm">
//         Don’t have an account?{" "}
//         <Link to="/signup" className="text-[#3E9E8C] font-semibold hover:underline">
//           Sign up
//         </Link>
//       </p>
//     </div>
//   </div>
// </div>
//   );
// };

// export default Login;

import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, FileText, Loader2, Lock, Mail } from 'lucide-react'

const Login = () => {

  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fieldErrors, setFieldErrors] = useState({
    email: '',
    password: ''
  });
  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const handleChangeInput = (e) => { }
  const handleBlur = (e) => { }
  const isFormData = () => { }
  const handleSubmit = async () => { }

  return (
    // <div className="flex min-h-screen bg-slate-900">
    //   {/* Left Side */}
    //   <div className="hidden lg:flex w-1/2 bg-[#3E9E8C] text-white flex-col justify-center items-center px-12">
    //     <h1 className="text-4xl font-bold mb-4 font-display">Welcome Back!</h1>
    //     <p className="text-lg text-gray-100 text-center leading-relaxed">
    //       Log in to continue managing your business efficiently with AI-powered invoicing.
    //     </p>
    //   </div>

    //   {/* Right Side */}
    //   <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-10">
    //     <div className="w-full max-w-md bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-700">
    //       <h2 className="text-3xl font-bold text-[#3E9E8C] mb-6 text-center font-display">
    //         Login to Your Account
    //       </h2>

    //       <form className="space-y-5">
    //         <div>
    //           <label className="block mb-2 text-gray-300 font-medium">Email</label>
    //           <input
    //             type="email"
    //             placeholder="Enter your email"
    //             autoComplete="off"
    //             className="w-full border border-slate-600 bg-slate-700 text-gray-200 rounded-md px-4 py-2 focus:outline-none focus:border-[#3E9E8C] focus:ring-1 focus:ring-[#3E9E8C] transition"
    //           />
    //         </div>

    //         <div>
    //           <label className="block mb-2 text-gray-300 font-medium">Password</label>
    //           <input
    //             type="password"
    //             placeholder="Enter your password"
    //             className="w-full border border-slate-600 bg-slate-700 text-gray-200 rounded-md px-4 py-2 focus:outline-none focus:border-[#3E9E8C] focus:ring-1 focus:ring-[#3E9E8C] transition"
    //           />
    //         </div>

    //         <button
    //           type="submit"
    //           className="w-full bg-[#3E9E8C] text-white py-2.5 rounded-md font-semibold hover:bg-[#2d7a6a] transition duration-200 shadow-md hover:shadow-[#3E9E8C]/30"
    //         >
    //           Login
    //         </button>
    //       </form>

    //       <p className="text-center mt-6 text-gray-400 text-sm">
    //         Don’t have an account?{" "}
    //         <Link to="/signup" className="text-[#3E9E8C] font-semibold hover:underline">
    //           Sign up
    //         </Link>
    //       </p>
    //     </div>
    //   </div>
    // </div>

    <div className=''>
      <div className=''>
        {/* Header */}
        <div className=''>
          <div className=''>
            <FileText className='' />
          </div>
          <h1 className='font-display'>Login to Your Account</h1>
          <p className='font-display'>Welcome Back Invoice Generator</p>
        </div>

        {/* Form */}
        <div className=''>
          {/* Email */}
          <div>
            <label className="">Email</label>
            <div className=''>
              <Mail className='' />
              <input
                type="email"
                name='email'
                placeholder='Enter your email'
                required
                value={formData.email}
                onChange={handleChangeInput}
                onBlur={handleBlur}
                className={`w-full pl-12 pr-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all ${fieldErrors.email && touched.email ? 'border-red-300 focus:ring-red-500' : "border-gray-300 focus:ring-black"}`}
              />
            </div>
            {fieldErrors.email && touched.email && (
              <p className=''>{fieldErrors.email}</p>
            )}
          </div>
          {/* password */}
          <div>
            <label className="">Password</label>
            <div className=''>
              <Lock className='' />
              <input
                type={showPassword ? "text" : "password"}
                name='password'
                placeholder='Enter your Password'
                required
                value={formData.password}
                onChange={handleChangeInput}
                onBlur={handleBlur}
                className={`w-full pl-12 pr-12 py-3 border rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all ${fieldErrors.password && touched.password ? "border-red-300 focus:ring-red-500" : "border-gray-300 focus:ring-black"}`}
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className=''
              >
                {showPassword ? (
                  <EyeOff className='' />
                ) : (
                  <Eye className='' />
                )
                }
              </button>
            </div>
            {fieldErrors.password && touched.password && (
              <p className=''>{fieldErrors.password}</p>
            )}
          </div>
          {/* Errors/success Message */}
          {
            error && (
              <div className=''>
                <p className=''>(error)</p>
              </div>
            )
          }
          {success && (
            <div className=''>
              <p className=''>(success)</p>
            </div>
          )}

          {/* sign In button */}
          <button
            onClick={handleSubmit}
            disabled={isLoading || !isFormValid()}
            className=''
          >
            {
              isLoading ?(
                <>
                  <Loader2 className=''/>
                  Signin In....
                </>
              ):
              (
                <>
                  Sign In
                  <ArrowRight className='' />
                </>
              )
            }
          </button>
        </div>
        
      </div>
    </div>
  )
}

export default Login