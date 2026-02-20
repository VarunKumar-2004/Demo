import React, { useState } from 'react';
import { Trophy, Eye, EyeOff } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [agreed, setAgreed] = useState(false);

    return (
        <div className="min-h-screen flex flex-col md:flex-row justify-center items-center bg-[#a3e635]">
            {/* Left Side - Green Info Area */}
            <div className="w-full md:w-1/2 p-8 md:py-12 md:pl-20 md:pr-10 flex flex-col justify-between items-center text-blue-500 min-h-[400px] md:min-h-screen">
                <div>
                    <h2 className="text-xl md:text-2xl font-bold mb-2">IT Karkana</h2>
                    <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight max-w-md">
                        Speed Up Your Work Flow With Our Web App
                    </h1>
                </div>

                {/* Illustration Placeholder - Using a div with a group of people look */}
                <div className="w-full flex-1 flex items-center justify-center py-8">
                    <div className="relative w-full max-w-sm aspect-square flex items-center justify-center">
                        {/* Using a simple placeholder text/svg to represent the cartoon group */}
                        <img
                            src="https://img.freepik.com/free-vector/happy-children-jumping-together_23-2148154109.jpg"
                            alt="Cartoon Kids Illustration"
                            className="w-full h-auto object-contain rounded-full"
                        />
                    </div>
                </div>

                <div className="mt-auto ml-[-27%]">
                    <p className="text-white text-lg font-medium">Digital It Media Solutions Pvt Ltd</p>
                </div>
            </div>

            {/* Right Side - Login Form Area */}
            <div className="w-full md:w-1/2 bg-[#a3e635] md:bg-transparent flex items-center justify-center p-4 md:pl-10 md:pr-20">
                <div className="bg-white w-full max-w-md rounded-[2.5rem] p-8 md:p-10 shadow-xl">
                    {/* Logo Section */}
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 bg-orange-50 border border-orange-200 rounded-full flex items-center justify-center">
                            <Trophy className="w-6 h-6 text-orange-400" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 leading-none">Schoolers</h2>
                            <p className="text-xs text-gray-500 font-medium">One Application for your Problems</p>
                        </div>
                    </div>

                    <form className="space-y-6 text-black" onSubmit={(e) => e.preventDefault()}>
                        {/* Email Field */}
                        <div className="space-y-1">
                            <label className="block text-sm font-bold text-gray-900">
                                Email address
                            </label>
                            <input
                                type="text"
                                placeholder="Enter Your ID"
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                            />
                        </div>

                        {/* Password Field */}
                        <div className="space-y-1">
                            <div className="flex justify-between items-center">
                                <label className="block text-sm font-bold text-gray-900">
                                    Password
                                </label>
                                <button type="button" className="text-xs font-bold text-indigo-600 hover:text-indigo-500">
                                    Forgot Password?
                                </button>
                            </div>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter Password"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="relative py-4 flex items-center">
                            <div className="flex-grow border-t border-gray-300"></div>
                            <span className="flex-shrink mx-4 text-gray-500 text-sm font-medium">Or</span>
                            <div className="flex-grow border-t border-gray-300"></div>
                        </div>

                        {/* Mobile OTP Section */}
                        <div className="space-y-1">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Enter Your Mobile Number"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                                />
                            </div>
                            <div className="flex justify-end">
                                <button type="button" className="text-xs font-bold text-black hover:underline mt-1">
                                    Send OTP
                                </button>
                            </div>
                        </div>

                        {/* Terms Checkbox */}
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <div
                                onClick={() => setAgreed(!agreed)}
                                className={cn(
                                    "w-5 h-5 rounded border border-gray-400 flex items-center justify-center transition-all",
                                    agreed ? "bg-black border-black" : "bg-white"
                                )}
                            >
                                {agreed && <div className="w-2 h-2 bg-white rounded-sm" />}
                            </div>
                            <input type="checkbox" className="hidden" checked={agreed} onChange={() => setAgreed(!agreed)} />
                            <span className="text-sm font-medium text-gray-700">I agree to the Terms & Privacy</span>
                        </label>

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="w-full bg-gray-600 text-white py-3 rounded-full text-lg font-bold hover:bg-gray-700 transition-colors mt-4"
                        >
                            Login
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
