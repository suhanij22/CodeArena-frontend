import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { loginUser } from '../authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate,Link } from 'react-router';
import { useEffect } from 'react';


// schema validation for signup form
const signupSchema = z.object({
    emailId: z.string().email(),
    password: z.string().min(8, "Password should contain atleast 8 character")
});

function Login() {
    const dispatch= useDispatch();
    const navigate= useNavigate();
    const {isAuthenticated, loading,error}= useSelector((state)=>state.auth);

    const { register,handleSubmit,formState: { errors },} =useForm({resolver: zodResolver(signupSchema)});

    useEffect(()=>{
            if(isAuthenticated){
                navigate('/');
            }
        },[isAuthenticated]);

    const submittedData=(data) => {dispatch(loginUser(data))};

return (
<div className="min-h-screen flex items-center justify-center px-4">
    <div className="card w-full max-w-md shadow-2xl">
        <div className="card-body p-8">
            <h1 className="text-4xl font-bold text-center text-white mb-6">Leetcode</h1>

            <form onSubmit={handleSubmit(submittedData)} className="space-y-5">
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
                <button type="submit" className={`btn btn-primary px-10 ${loading? 'loading':''}`} disabled={loading}>{loading ? 'Logging...' : 'Login'}</button>
                </div>

                <div className="flex justify-center pt-1">
                    <span>Don't have an account?</span>
                    <Link to="/signup" className="text-blue-500 hover:underline pl-1 underline">Sign Up</Link>
                </div>
            </form>

        </div>
    </div>
</div>
);
}

export default Login;