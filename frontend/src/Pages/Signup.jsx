import React, { useState, useEffect, useRef } from 'react';
import { NavigationBar } from '../components/NavigationBar';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI, authUtils } from '../utils/api';

export const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const acceptedTermsRef = useRef(false);

  useEffect(() => {
    acceptedTermsRef.current = acceptedTerms;
  }, [acceptedTerms]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleGoogleCallbackResponse = async (resp) => {
    try {
      if (!acceptedTermsRef.current) {
        setError('You must agree to the Terms of Service and Privacy Policy before using Google sign-in');
        return;
      }
      if (!resp.credential) {
        setError('Google sign-up failed: No credential received');
        return;
      }
      setIsSubmitting(true);
      setError('');
      const response = await authAPI.oauthGoogle(resp.credential);
      authUtils.setAuthData(response.data.user, response.data.token);
      setSuccess('Account created! Redirecting...');
      setTimeout(() => navigate('/'), 800);
    } catch (err) {
      setError(err.message || 'Google sign-up failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientId) return;

    const initGoogle = () => {
      if (!window.google?.accounts?.id) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: handleGoogleCallbackResponse,
      });
      const el = document.getElementById('googleSignUpDiv');
      if (el) {
        window.google.accounts.id.renderButton(el, {
          theme: 'outline',
          size: 'large',
          width: 250,
          text: 'signup_with',
        });
      }
    };

    if (window.google?.accounts?.id) {
      initGoogle();
    } else {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = initGoogle;
      document.body.appendChild(script);
    }
  }, []);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/;
    const phoneRegex = /^\+?[0-9]{10,15}$/;

    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }
    if (formData.phoneNumber && !phoneRegex.test(formData.phoneNumber)) {
      setError('Please enter a valid phone number (10-15 digits)');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!acceptedTerms) {
      setError('You must agree to the Terms of Service and Privacy Policy');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');
      setSuccess('');

      const response = await authAPI.signup({
        name: formData.name,
        email: formData.email,
        phoneNumber: formData.phoneNumber || undefined,
        password: formData.password,
      });

      authUtils.setAuthData(response.data.user, response.data.token);
      setSuccess('Account created successfully! Redirecting...');
      setTimeout(() => navigate('/'), 800);
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f0edff] to-[#f8f8f8]">
      <NavigationBar />

      <div className="w-full flex justify-center pt-[100px] pb-10">
        <div className="bg-white rounded-[32px] px-10 py-10 shadow-xl w-[420px] flex flex-col items-center">

          <h1 className="font-bold text-[#300dad] text-3xl text-center mb-1">Create Account</h1>
          <p className="text-gray-500 text-sm text-center mb-6">Join HomeRevive and book home services easily</p>

          {error && (
            <div className="w-full mb-4 p-3 bg-red-50 border border-red-300 text-red-600 rounded-xl text-sm text-center">
              {error}
            </div>
          )}
          {success && (
            <div className="w-full mb-4 p-3 bg-green-50 border border-green-300 text-green-600 rounded-xl text-sm text-center">
              {success}
            </div>
          )}

          <form onSubmit={handleSignup} className="w-full flex flex-col gap-4">

            <div className="flex flex-col gap-1">
              <label className="text-gray-700 text-sm font-medium">Full Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full h-10 bg-[#f0edff] rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#5d35ee]"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-gray-700 text-sm font-medium">Phone Number <span className="text-gray-400 font-normal">(optional)</span></label>
              <input
                type="tel"
                name="phoneNumber"
                placeholder="e.g. 9876543210"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className="w-full h-10 bg-[#f0edff] rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#5d35ee]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-gray-700 text-sm font-medium">Email Address <span className="text-red-500">*</span></label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full h-10 bg-[#f0edff] rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#5d35ee]"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-gray-700 text-sm font-medium">Password <span className="text-red-500">*</span></label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Min. 6 characters"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full h-10 bg-[#f0edff] rounded-xl px-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#5d35ee]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-gray-700 text-sm font-medium">Confirm Password <span className="text-red-500">*</span></label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full h-10 bg-[#f0edff] rounded-xl px-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#5d35ee]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
                >
                  {showConfirm ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2 text-xs text-gray-600">
              <input
                type="checkbox"
                id="terms"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#5d35ee] cursor-pointer"
              />
              <label htmlFor="terms" className="leading-4 cursor-pointer">
                By continuing, you agree to our{' '}
                <a href="#" className="text-[#5d35ee] underline">Terms of Service</a> and{' '}
                <a href="#" className="text-[#5d35ee] underline">Privacy Policy</a>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-2.5 text-white rounded-xl text-sm font-semibold transition ${
                isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#5d35ee] hover:bg-[#472dd1]'
              }`}
            >
              {isSubmitting ? 'Creating account...' : 'Create Account'}
            </button>

            <div className="flex items-center gap-3 my-1">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-gray-400 text-xs">or sign up with</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <div className="flex justify-center">
              <div id="googleSignUpDiv"></div>
            </div>

            <p className="text-sm text-center text-gray-600 mt-1">
              Already have an account?{' '}
              <Link to="/login" className="text-[#300dad] font-semibold hover:underline">Log In</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};
