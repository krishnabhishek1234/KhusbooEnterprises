import React from "react";

const ForgetPassword = ()=>{
    return (
        <form className="min-h-[80vh] flex items-center">
            <div className=" flex flex-col gap-3 m-auto p-8 border border-gray-300 rounded-xl items-start min-w-[340px] sm:min-w-96 text-sm shadow-lg">
                <p className="font-semibold text-xl text-blue-600">Forget Password</p>
                <div className="w-full ">
                    <p>Enter email</p>
                    <input className="w-full p-2 mt-1 border border-zinc-400 rounded" type="email" required></input>
                </div>
                <div className="w-full">
                    <button className="border bg-blue-600 text-white w-full p-2 rounded">Reset Password</button>
                </div>
            </div>
        </form>
    )
}

export default ForgetPassword