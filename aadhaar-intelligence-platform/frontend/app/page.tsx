'use client';

import React from 'react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-dark via-blue-900 to-cyber-dark">
      {/* Navigation */}
      <nav className="border-b border-cyber-blue border-opacity-20 bg-cyber-dark bg-opacity-80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyber-blue">
            🛡️ Aadhaar Intelligence
          </h1>
          <div className="flex gap-4">
            <button className="px-4 py-2 text-gray-300 hover:text-white transition">
              Features
            </button>
            <button className="cyber-button">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl">
          <h2 className="text-6xl font-bold mb-6 bg-gradient-to-r from-cyber-blue via-blue-400 to-security-green bg-clip-text text-transparent">
            Digital Identity Intelligence Platform
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            A military-grade security system that converts Aadhaar data into societal insight
            while protecting every citizen's identity with quantum-safe encryption
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="cyber-button px-8 py-3 text-lg">
              Get Started
            </button>
            <button className="px-8 py-3 text-lg border-2 border-cyber-blue text-cyber-blue rounded-lg hover:bg-cyber-blue hover:text-white transition">
              Learn More
            </button>
          </div>

          {/* Status Indicators */}
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="cyber-card text-center">
              <div className="cyber-badge mb-2 justify-center">Active</div>
              <p className="text-sm">Zero-Trust Security</p>
            </div>
            <div className="cyber-card text-center">
              <div className="cyber-badge mb-2 justify-center">Secure</div>
              <p className="text-sm">Quantum-Safe</p>
            </div>
            <div className="cyber-card text-center">
              <div className="cyber-badge mb-2 justify-center">Protected</div>
              <p className="text-sm">ISO 27001</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h3 className="text-4xl font-bold text-center mb-12 text-cyber-blue">
          Core Capabilities
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Identity Tokenization', desc: 'AES-256 encrypted tokens, never expose Aadhaar' },
            { title: 'Fraud Detection', desc: 'Real-time AI anomaly detection engine' },
            { title: 'Trend Analysis', desc: 'Predictive analytics and societal insights' },
            { title: 'Citizen Vault', desc: 'Citizens control identity usage permissions' },
            { title: 'Blockchain Ledger', desc: 'Immutable identity update records' },
            { title: 'Quantum Security', desc: 'Post-quantum encryption ready' },
          ].map((feature, i) => (
            <div key={i} className="cyber-card hover:glow-effect">
              <h4 className="text-lg font-bold text-security-green mb-2">
                {feature.title}
              </h4>
              <p className="text-gray-300 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cyber-blue border-opacity-20 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-sm">
          <p>🔐 Military-Grade Encryption | 🛡️ Zero-Trust Architecture | 🌐 Global Standard</p>
          <p className="mt-4">© 2026 Aadhaar Intelligence Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
