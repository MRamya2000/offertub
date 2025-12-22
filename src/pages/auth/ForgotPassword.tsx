
import React, { useState } from 'react';
import { X, Mail, Lock, Check, Eye, EyeOff } from 'lucide-react';

interface ForgotPasswordProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToLogin?: () => void;
}

type Step = 'email' | 'otp' | 'password' | 'success';

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ isOpen, onClose, onNavigateToLogin }) => {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [errors, setErrors] = useState({
    email: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }

    if (errors.otp) {
      setErrors(prev => ({ ...prev, otp: '' }));
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleEmailSubmit = () => {
    if (!email.trim()) {
      setErrors(prev => ({ ...prev, email: 'Email is required' }));
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrors(prev => ({ ...prev, email: 'Invalid email format' }));
      return;
    }

    // Simulate sending OTP
    console.log('Sending OTP to:', email);
    setStep('otp');
  };

  const handleOtpSubmit = () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      setErrors(prev => ({ ...prev, otp: 'Please enter complete 6-digit OTP' }));
      return;
    }

    // Simulate OTP verification
    console.log('Verifying OTP:', otpValue);
    setStep('password');
  };

  const handlePasswordSubmit = () => {
    let hasError = false;
    const newErrors = { email: '', otp: '', newPassword: '', confirmPassword: '' };

    if (!newPassword) {
      newErrors.newPassword = 'Password is required';
      hasError = true;
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters';
      hasError = true;
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
      hasError = true;
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    // Simulate password reset
    console.log('Password reset successful');
    setStep('success');
  };

  const handleClose = () => {
    setStep('email');
    setEmail('');
    setOtp(['', '', '', '', '', '']);
    setNewPassword('');
    setConfirmPassword('');
    setShowNewPassword(false);
    setShowConfirmPassword(false);
    setErrors({ email: '', otp: '', newPassword: '', confirmPassword: '' });
    onClose();
  };

  const handleSuccessClose = () => {
    handleClose();
    // Navigate to login after closing
    if (onNavigateToLogin) {
      onNavigateToLogin();
    } else {
      // Fallback to direct navigation if no callback provided
      window.location.href = '/login';
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      style={{ background: '#000A35D9' }}
      onClick={handleBackdropClick}
    >
      <div 
        className="bg-white rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-8 pt-8 pb-6 border-b border-gray-100 relative">
          <button
            onClick={handleClose}
            type="button"
            className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer z-10"
            aria-label="Close"
          >
            <X size={24} />
          </button>
          <h2 className="text-2xl font-bold text-[#C69A31] pr-10">
            {step === 'email' && 'Forgot Password'}
            {step === 'otp' && 'Verify OTP'}
            {step === 'password' && 'Reset Password'}
            {step === 'success' && 'Success!'}
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            {step === 'email' && 'Enter your email to receive OTP'}
            {step === 'otp' && `OTP sent to ${email}`}
            {step === 'password' && 'Create your new password'}
            {step === 'success' && 'Your password has been reset'}
          </p>
        </div>

        {/* Email Step */}
        {step === 'email' && (
          <div className="px-8 py-6 space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#000A35] mb-2">
                <Mail className="inline mr-2 text-[#C69A31]" size={16} />
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={handleEmailChange}
                onKeyDown={(e) => e.key === 'Enter' && handleEmailSubmit()}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.email ? 'border-red-500' : 'border-gray-200'
                } focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent transition-all`}
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            <button
              onClick={handleEmailSubmit}
              className="w-full bg-[#C69A31] hover:bg-[#B38A28] text-white font-semibold py-3 rounded-lg transition-colors duration-200 mt-6"
            >
              Send OTP
            </button>
          </div>
        )}

        {/* OTP Step */}
        {step === 'otp' && (
          <div className="px-8 py-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#000A35] mb-4 text-center">
                Enter 6-Digit OTP
              </label>
              <div className="flex justify-center gap-2 mb-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => {
                      handleOtpKeyDown(index, e);
                      if (e.key === 'Enter' && otp.every(d => d)) {
                        handleOtpSubmit();
                      }
                    }}
                    className={`w-12 h-12 text-center text-xl font-semibold rounded-lg border ${
                      errors.otp ? 'border-red-500' : 'border-gray-200'
                    } focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent transition-all`}
                  />
                ))}
              </div>
              {errors.otp && (
                <p className="text-red-500 text-xs mt-2 text-center">{errors.otp}</p>
              )}
            </div>

            <button
              onClick={handleOtpSubmit}
              className="w-full bg-[#C69A31] hover:bg-[#B38A28] text-white font-semibold py-3 rounded-lg transition-colors duration-200 mt-6"
            >
              Verify OTP
            </button>

            <button
              onClick={() => setStep('email')}
              className="w-full text-[#C69A31] hover:text-[#B38A28] font-medium py-2 transition-colors duration-200"
            >
              Back to Email
            </button>
          </div>
        )}

        {/* Password Step */}
        {step === 'password' && (
          <div className="px-8 py-6 space-y-4">
            <div>
              <label htmlFor="newPassword" className="block text-sm font-medium text-[#000A35] mb-2">
                <Lock className="inline mr-2 text-[#C69A31]" size={16} />
                New Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  id="newPassword"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (errors.newPassword) {
                      setErrors(prev => ({ ...prev, newPassword: '' }));
                    }
                  }}
                  className={`w-full px-4 py-3 pr-12 rounded-lg border ${
                    errors.newPassword ? 'border-red-500' : 'border-gray-200'
                  } focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent transition-all`}
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#C69A31] transition-colors"
                >
                  {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.newPassword && (
                <p className="text-red-500 text-xs mt-1">{errors.newPassword}</p>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#000A35] mb-2">
                <Lock className="inline mr-2 text-[#C69A31]" size={16} />
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) {
                      setErrors(prev => ({ ...prev, confirmPassword: '' }));
                    }
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && handlePasswordSubmit()}
                  className={`w-full px-4 py-3 pr-12 rounded-lg border ${
                    errors.confirmPassword ? 'border-red-500' : 'border-gray-200'
                  } focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent transition-all`}
                  placeholder="Confirm new password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#C69A31] transition-colors"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
              )}
            </div>

            <button
              onClick={handlePasswordSubmit}
              className="w-full bg-[#C69A31] hover:bg-[#B38A28] text-white font-semibold py-3 rounded-lg transition-colors duration-200 mt-6"
            >
              Reset Password
            </button>
          </div>
        )}

        {/* Success Step */}
        {step === 'success' && (
          <div className="px-8 py-12 text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="text-green-600" size={40} />
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-[#000A35] mb-2">
                Password Reset Successful!
              </h3>
              <p className="text-gray-600">
                Your password has been successfully reset. You can now log in with your new password.
              </p>
            </div>

            <button
              onClick={handleSuccessClose}
              className="w-full bg-[#C69A31] hover:bg-[#B38A28] text-white font-semibold py-3 rounded-lg transition-colors duration-200"
            >
              Go to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;