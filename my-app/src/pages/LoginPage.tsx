import React from 'react';

const LoginPage: React.FC = () => {
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
  };

  return (
    <div id="loginPage" className="min-h-screen flex items-center justify-center gradient-light relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 gradient-primary rounded-full opacity-10"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 gradient-primary rounded-full opacity-10"></div>
      </div>

      <div className="glass-effect p-10 rounded-3xl shadow-elegant w-full max-w-md mx-4 hover-lift relative z-10">
        <div className="text-center mb-10">
          <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-elegant">
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"></path>
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-construction-dark mb-3">Construction AI Assistant</h1>
          <p className="text-construction-grey text-lg">Your intelligent construction companion</p>
        </div>

        <form id="loginForm" className="space-y-8" onSubmit={handleLogin}>
          <div className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-construction-dark mb-3">Email Address</label>
              <input type="email" id="email" name="email" required
                     className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-construction-blue focus:border-transparent transition-all duration-300 bg-white/80 hover:bg-white"
                     placeholder="Enter your email" />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-construction-dark mb-3">Password</label>
              <input type="password" id="password" name="password" required
                     className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-construction-blue focus:border-transparent transition-all duration-300 bg-white/80 hover:bg-white"
                     placeholder="Enter your password" />
            </div>
          </div>

          <button type="submit" id="loginBtn"
                  className="w-full gradient-primary text-white py-4 px-6 rounded-xl hover:shadow-elegant focus:outline-none focus:ring-4 focus:ring-construction-blue/30 transition-all duration-300 font-semibold text-lg hover-lift">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;

