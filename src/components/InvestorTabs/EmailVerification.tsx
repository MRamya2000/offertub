// import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';

const EmailVerificationPage = () => {
  const handleLoginRedirect = () => {
    // Replace with your actual login page URL
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Success State */}
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-3">
              Email Verified Successfully!
            </h1>
            
            <p className="text-gray-600 text-lg mb-8">
              Your email has been verified. You can now login to Continue.
            </p>
            
            <button
              onClick={handleLoginRedirect}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2 group shadow-lg"
            >
              Continue to Login
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Help Text */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Having trouble? <a href="/support" className="text-blue-600 hover:underline font-medium">Contact Support</a>
        </p>
      </div>
    </div>
  );
};

export default EmailVerificationPage;