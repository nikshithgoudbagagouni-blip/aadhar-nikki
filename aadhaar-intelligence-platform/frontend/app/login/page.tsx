'use client';

import React, { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mfaRequired, setMfaRequired] = useState(false);
  const [otp, setOtp] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // Login logic will be implemented with API integration
    setMfaRequired(true);
  };

  const handleMFA = async (e: React.FormEvent) => {
    e.preventDefault();
    // MFA verification logic
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-dark via-blue-900 to-cyber-dark flex items-center justify-center p-4">
      {/* Background animation */}
      <div className="fixed inset-0 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-blue via-transparent to-security-green animate-pulse-slow"></div>
      </div>

      {/* Login Container */}
      <div className="relative z-10 w-full max-w-md">
        <div className="cyber-card">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-cyber-blue mb-2">
              Aadhaar Intelligence
            </h1>
            <p className="text-gray-400 text-sm">
              Security Blueprint System
            </p>
          </div>

          {!mfaRequired ? (
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="cyber-input"
                  placeholder="admin@aadhaar-intelligence.gov.in"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="cyber-input"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-cyber-blue"
                  />
                  <span className="text-gray-300">Remember me</span>
                </label>
                <a href="#" className="text-cyber-blue hover:underline">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="cyber-button w-full"
              >
                Sign In
              </button>
            </form>
          ) : (
            <form onSubmit={handleMFA} className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold mb-2">Multi-Factor Authentication</h2>
                <p className="text-gray-400 text-sm">
                  Enter the code from your authenticator app
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  6-Digit Code
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="cyber-input text-center text-2xl tracking-widest"
                  placeholder="000000"
                  maxLength={6}
                  required
                />
              </div>

              <button
                type="submit"
                className="cyber-button w-full"
              >
                Verify
              </button>

              <button
                type="button"
                onClick={() => setMfaRequired(false)}
                className="w-full py-2 text-cyber-blue hover:underline"
              >
                Back to Login
              </button>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-cyber-blue border-opacity-20">
            <p className="text-center text-xs text-gray-400">
              🔐 Military-Grade Encryption | Zero-Trust Security
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
