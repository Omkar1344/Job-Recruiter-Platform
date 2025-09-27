// src/pages/Home.jsx
import { Link } from "react-router-dom";

// React Router Link component should be available in your environment
// import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-pink-50 to-purple-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-pink-200 to-purple-300 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-purple-300 to-pink-300 rounded-full opacity-10"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Main heading */}
        <div className="mb-8">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-purple-900 via-pink-600 to-purple-700 bg-clip-text text-transparent mb-6 leading-tight">
            Welcome to
            <span className="block text-6xl sm:text-7xl lg:text-8xl font-extrabold mt-2">
              Recruitify
            </span>
          </h1>
          
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-400 mx-auto mb-8 rounded-full"></div>
        </div>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl lg:text-3xl text-gray-600 font-light mb-12 max-w-3xl mx-auto leading-relaxed">
          Your one-stop platform for 
          <span className="text-purple-700 font-medium"> job applications</span> and
          <span className="text-pink-600 font-medium"> recruitment</span>.
        </p>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-purple-100 hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-purple-800 mb-2">Easy Applications</h3>
            <p className="text-gray-600 text-sm">Apply to jobs with just a few clicks</p>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-pink-100 hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-pink-700 mb-2">Top Talent</h3>
            <p className="text-gray-600 text-sm">Connect with skilled professionals</p>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-purple-100 hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-700 to-pink-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-purple-800 mb-2">Fast Matching</h3>
            <p className="text-gray-600 text-sm">AI-powered job recommendations</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/register">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-900 to-purple-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 min-w-[160px] overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 flex items-center justify-center">
                Get Started
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </Link>
          
          <Link to="/login">
            <button className="group px-8 py-4 bg-white/80 backdrop-blur-sm text-purple-800 font-semibold rounded-2xl border-2 border-purple-200 hover:border-pink-300 hover:bg-pink-50/80 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 min-w-[160px]">
              <span className="flex items-center justify-center">
                Sign In
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
              </span>
            </button>
          </Link>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 pt-8 border-t border-purple-100">
          <p className="text-gray-500 text-sm mb-6">Trusted by professionals worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="bg-white/50 rounded-lg px-4 py-2 text-purple-700 font-medium">10K+ Jobs</div>
            <div className="bg-white/50 rounded-lg px-4 py-2 text-pink-600 font-medium">5K+ Companies</div>
            <div className="bg-white/50 rounded-lg px-4 py-2 text-purple-700 font-medium">50K+ Candidates</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
