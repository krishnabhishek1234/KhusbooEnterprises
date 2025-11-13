import React from "react";
import { useState } from 'react'
import { useNavigate } from "react-router-dom";

const Login = () => {

    const [state, setState] = useState("SignUp")
    const navigate = useNavigate();

    return (
        <form className="min-h-[80vh] flex items-center">
            <div className=" flex flex-col gap-3 m-auto p-8 border border-gray-300 rounded-xl min-w-[340px] sm:min-w-96 text-sm shadow-lg">
                <p className="text-xl text-blue-600 font-semibold">{state == 'SignUp' ? "Create Account" : "Login"}</p>
                <p className="text-xs">Please {state == 'SignUp' ? "create account" : "login"} to buy </p>
                {
                    state == 'SignUp' && <div className="w-full">
                        <p>Full Name</p>
                        <input className="border border-zinc-400 w-full p-2 mt-1 rounded" type="text" required placeholder=""/>
                    </div>
                }
                <div className="w-full">
                    <p>Email</p>
                    <input className="border border-zinc-400 w-full p-2 mt-1 rounded" type="email" required />
                </div>
                <div className="w-full">
                    <p>Password</p>
                    <input className="border border-zinc-400 w-full p-2 mt-1 rounded" type="password" required/>
                </div>
                {
                    state == "Login" && <div className="flex justify-end">
                        <p className="text-blue-500 text-sm underline cursor-pointer " onClick={()=>navigate('/forgetPassword')}>forget password?</p>
                    </div>
                }
                <button type="submit" className="border rounded-md bg-blue-600 text-white w-full p-2 mt-1 cursor-pointer">{state == 'SignUp' ? "Create Account" : "Login"}</button>
                {
                    state == "SignUp" 
                    ? <p className="text-sm">Already have an account? <span onClick={()=>setState("Login")} className="text-sm underline cursor-pointer text-blue-500">Login</span></p>
                    : <p className="text-sm">Create an account? <span onClick={()=>setState("SignUp")} className="text-sm underline cursor-pointer text-blue-500">click here</span></p>
                }
            </div>
        </form>

    )
}

export default Login