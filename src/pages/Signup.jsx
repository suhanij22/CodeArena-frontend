import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate,Link } from 'react-router';
import { useEffect } from 'react';
import { registerUser } from '../authSlice';
import Login from './Login';

// schema validation for signup form
const signupSchema = z.object({
    firstName: z.string().min(3, "Name should contain atleast 3 char"),
    emailId: z.string().email(),
    password: z.string().min(8, "Password should contain atleast 8 character")
});

function Signup() {
    const dispatch= useDispatch();
    const navigate= useNavigate();
    const {isAuthenticated, loading,error}= useSelector((state)=>state.auth);

    const { register,handleSubmit,formState: { errors },} =useForm({resolver: zodResolver(signupSchema)});

    useEffect(()=>{
        if(isAuthenticated){
            navigate('/');
        }
    },[isAuthenticated]);

    const submittedData=(data) => {dispatch(registerUser(data))}; //this dispatches data to the async thunk where it sends to backend api  

return (
<div className="min-h-screen flex items-center justify-center px-4">
    <div className="card w-full max-w-md shadow-2xl">
        <div className="card-body p-8">
            <h1 className="text-4xl font-bold text-center text-white mb-6">Leetcode</h1>

            <form onSubmit={handleSubmit(submittedData)} className="space-y-5">
                <div>
                <label className="label">
                    <span className="label-text text-gray-300">First Name</span>
                </label>

                <input {...register('firstName')} type="text" placeholder="John" className="input input-bordered w-full text-white"/>

                {errors.firstName && (<p className="text-red-500 text-sm mt-1"> {errors.firstName.message}</p>)}
                </div>
                
                <div>
                <label className="label">
                    <span className="label-text text-gray-300">Email</span>
                </label>

                <input {...register('emailId')} type="email" placeholder="john@example.com" className="input input-bordered w-full text-white"/>

                {errors.emailId && ( <p className="text-red-500 text-sm mt-1"> {errors.emailId.message}</p>)}
                </div>
                
                <div>
                    <label className="label">
                    <span className="label-text text-gray-300">Password</span>
                    </label>

                    <input {...register('password')} type="password" placeholder="••••••••" className="input input-bordered w-full text-white"/>

                    {errors.password&&(<p className="text-red-500 text-sm mt-1">{errors.password.message}</p>)}
                </div>
                
                <div className="flex form-control justify-center pt-4">
                <button type="submit" className={`btn btn-primary px-10 ${loading? 'loading':''}`} disabled={loading}>{loading ? 'Signing Up...' : 'Sign Up'}</button>
                </div>

                <div className="flex justify-center pt-1">
                    <span>Already have an account?</span>
                    <Link to="/login" className="text-blue-500 hover:underline pl-1 underline">Login</Link>
                </div>
            </form>

        </div>
    </div>
</div>
);
}

export default Signup;


  
//import { useEffect, useState } from "react";

// {
//     const [name,setName]= useState('');
//     const [email,setEmail]= useState('');
//     const [password,setPassword]= useState('');
    
//     const handleSubmit=(e)=>{
//         e.preventDefault();
//         console.log(name,email,password);
//     }
//     return(
//         <>
//         <form onSubmit={handleSubmit} className="min-h-screen flex flex-col justify-center items-center gap-y-3">
//             <input type="text" value={name} placeholder="Enter your FirstName" onChange={(e)=>setName(e.target.value)} />
//             <input type="text" value={email} placeholder="Enter your Email" onChange={(e)=>setEmail(e.target.value)} />
//             <input type="text" value={password} placeholder="Enter your Password" onChange={(e)=>setPassword(e.target.value)} />
//             <button type="submit">submit</button>
        
//         </form>
//         </>
//     )
// }