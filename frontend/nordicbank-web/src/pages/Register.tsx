import { useState,type FormEvent } from "react";
import {Link} from "react-router-dom";

function Register(){
    const[fullName,setFullName]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[confirmPassword,setConfirmPassword]=useState("");

    function handleRegister(event:FormEvent<HTMLFormElement>){
        event.preventDefault();

        if(password!= confirmPassword){
            alert("Passwords donot match ");
            return;
        }
       alert("Registration form submitted.Backend registration is not connected yer.");
    }

    return(
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
        <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-xl ring-slate-200 sm:p-10">
        <Link to="/login" className="text-2xl font-bold text-[#10243A]">
         Nordic<span className="text-teal-600">Bank</span>
        </Link>

        <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-teal-700">
         Get started 
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#10243A]">
        Create your account 
        </h1>
        <p className="mt-2 text-sm text-slate-500">
        Join NordicBank's digital banking demo 
        </p>
        <form onSubmit={handleRegister} className="mt-8 space-y-5">
        <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
        Full name 
        </label>
        <input type="text"
        value={fullName}
        onChange={(event)=>setFullName(event.target.value)}
        placeholder="Enter your full name "
        required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />
      
        </div>

         <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            />
          </div>

           <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create a password"
              minLength={8}
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            />
            <p className="mt-1 text-xs text-slate-400">
              Use at least 8 characters.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Confirm password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Enter your password again"
              minLength={8}
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            />
          </div>
                <button
            type="submit"
            className="w-full rounded-xl bg-[#10243A] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            Create account
          </button>
        

        
        </form>
           <p className="mt-7 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-teal-700 hover:text-teal-900">
            Sign in
          </Link>
        </p>

        <p className="mt-6 text-center text-xs text-slate-400">
          NordicBank is a demonstration banking application.
        </p>
        
        </div>
        
        
        </div>
    );
}

export default Register;