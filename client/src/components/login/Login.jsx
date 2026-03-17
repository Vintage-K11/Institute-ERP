import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Minimalist Logo Area */}
        <div className="flex justify-center">
          <img src="/induxlogo.png" alt="Indux Logo" className="h-20 w-auto object-contain" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
          Indux Institute ERP
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Enterprise Resource Planning Portal
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg">
        <div className="bg-white py-10 px-6 shadow-xl sm:rounded-2xl sm:px-10 border border-gray-100">
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-gray-900">Sign in to your account</h3>
            <p className="text-sm text-gray-500 mt-2">Please select your portal to continue</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Faculty Option */}
            <Link
              to="/login/facultylogin"
              className="relative flex flex-col items-center p-6 border border-gray-200 rounded-xl hover:border-indigo-500 hover:ring-1 hover:ring-indigo-500 transition-all duration-200 group bg-gray-50 hover:bg-white shadow-sm hover:shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-indigo-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
              </svg>
              <span className="text-base font-semibold text-gray-900">Faculty Portal</span>
              <span className="text-xs text-gray-500 mt-1 text-center">Staff & Management</span>
            </Link>

            {/* Student Option */}
            <Link
              to="/login/studentlogin"
              className="relative flex flex-col items-center p-6 border border-gray-200 rounded-xl hover:border-indigo-500 hover:ring-1 hover:ring-indigo-500 transition-all duration-200 group bg-gray-50 hover:bg-white shadow-sm hover:shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-indigo-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
              </svg>
              <span className="text-base font-semibold text-gray-900">Student Portal</span>
              <span className="text-xs text-gray-500 mt-1 text-center">Access your dashboard</span>
            </Link>
          </div>

          <div className="mt-10 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Indux Technology. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
