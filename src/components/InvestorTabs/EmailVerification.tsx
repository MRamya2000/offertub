import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const VerifyEmail: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'expired' | 'invalid_link' | 'unknown'>('loading');

  useEffect(() => {
    // Read query parameters
    const success = searchParams.get('success');
    const error = searchParams.get('error');

    if (success === 'true') {
      setStatus('success');
      // Auto-redirect/close after 3 seconds
      setTimeout(() => {
        // Try to close the window (if opened from email)
        window.close();
        // If window.close() doesn't work (browser security), redirect back
        if (!window.closed) {
          navigate('/register');
        }
      }, 3000);
    } else if (error === 'expired') {
      setStatus('expired');
    } else if (error === 'invalid_link') {
      setStatus('invalid_link');
    } else {
      setStatus('unknown');
    }
  }, [searchParams, navigate]);

  // Success state
  if (status === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Email Verified Successfully!</h1>
          <p className="text-gray-600 mb-6">Your email has been verified. You can now close this window and continue with registration.</p>
          <p className="text-sm text-gray-400 mb-6">This window will close automatically in 3 seconds...</p>
          <button
            onClick={() => {
              window.close();
              if (!window.closed) navigate('/investor-registration');
            }}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition"
          >
            Close Window
          </button>
        </div>
      </div>
    );
  }

  // Expired link state
  if (status === 'expired') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Verification Link Expired</h1>
          <p className="text-gray-600 mb-6">This verification link has expired or has already been used.</p>
          <button
            onClick={() => navigate('/register')}
            className="bg-[#B8922E] hover:bg-[#A07F26] text-white px-6 py-3 rounded-lg font-medium transition"
          >
            Request New Link
          </button>
        </div>
      </div>
    );
  }

  // Invalid link state
  if (status === 'invalid_link') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Invalid Verification Link</h1>
          <p className="text-gray-600 mb-6">The verification link is invalid or malformed.</p>
          <button
            onClick={() => navigate('/register')}
            className="bg-[#B8922E] hover:bg-[#A07F26] text-white px-6 py-3 rounded-lg font-medium transition"
          >
            Back to Registration
          </button>
        </div>
      </div>
    );
  }

  // Loading state
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12 max-w-md w-full text-center">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
        <p className="text-gray-600 text-lg">Verifying your email...</p>
      </div>
    </div>
  );
};

export default VerifyEmail;