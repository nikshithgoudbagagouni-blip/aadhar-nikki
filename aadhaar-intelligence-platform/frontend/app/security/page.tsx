'use client';

import React from 'react';

export default function SecurityPage() {
  const pillars = [
    {
      title: 'Zero-Trust Architecture',
      description: 'Every request authenticated and authorized',
      features: [
        'No implicit trust',
        'Continuous validation',
        'Device fingerprinting',
        'MFA enforcement',
      ],
    },
    {
      title: 'Encryption Everywhere',
      description: 'AES-256 encryption for all data',
      features: [
        'Data at rest encrypted',
        'Data in transit encrypted',
        'HSM key storage',
        'Quantum-safe ready',
      ],
    },
    {
      title: 'Immutable Audit Trail',
      description: 'Blockchain-backed identity history',
      features: [
        'Tamper-proof records',
        'SHA-256 hashing',
        'Consensus validation',
        'Complete transparency',
      ],
    },
    {
      title: 'Identity Tokenization',
      description: 'Service-specific encrypted tokens',
      features: [
        'No Aadhaar exposure',
        'Auto-expiring tokens',
        'One per service',
        'Secure mapping',
      ],
    },
    {
      title: 'Real-time Fraud Detection',
      description: 'ML-powered anomaly detection',
      features: [
        'Frequency analysis',
        'Geo-location checks',
        'Device verification',
        'Operator tracking',
      ],
    },
    {
      title: 'Citizen Control',
      description: 'Users manage identity access',
      features: [
        'View access logs',
        'Grant/revoke permissions',
        'Time-based controls',
        'Health score tracking',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-dark via-blue-900 to-cyber-dark p-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-cyber-blue mb-4">🛡️ Security Architecture</h1>
        <p className="text-gray-400 text-lg">
          Military-grade security framework protecting citizen digital identities
        </p>
      </div>

      {/* Security Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {pillars.map((pillar, i) => (
          <div key={i} className="cyber-card group hover:shadow-2xl transition-all">
            <h3 className="text-lg font-bold text-security-green mb-2">{pillar.title}</h3>
            <p className="text-gray-400 text-sm mb-4">{pillar.description}</p>
            <ul className="space-y-2">
              {pillar.features.map((feature, j) => (
                <li key={j} className="flex gap-2 text-sm">
                  <span className="text-security-green">✓</span>
                  <span className="text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Data Flow Diagram */}
      <div className="cyber-card mb-12">
        <h2 className="text-2xl font-bold text-cyber-blue mb-6">Data Flow Architecture</h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-cyber-blue bg-opacity-20 text-cyber-blue rounded font-mono text-sm">
              User Request
            </div>
            <span className="text-2xl text-security-green">→</span>
            <div className="px-4 py-2 bg-cyber-blue bg-opacity-20 text-cyber-blue rounded font-mono text-sm">
              Token Generation
            </div>
          </div>
          <div className="flex items-center gap-4 ml-8">
            <div className="px-4 py-2 bg-cyber-blue bg-opacity-20 text-cyber-blue rounded font-mono text-sm">
              Encrypted API Call
            </div>
            <span className="text-2xl text-security-green">→</span>
            <div className="px-4 py-2 bg-cyber-blue bg-opacity-20 text-cyber-blue rounded font-mono text-sm">
              Zero-Trust Validation
            </div>
          </div>
          <div className="flex items-center gap-4 ml-16">
            <div className="px-4 py-2 bg-cyber-blue bg-opacity-20 text-cyber-blue rounded font-mono text-sm">
              Microservice Router
            </div>
            <span className="text-2xl text-security-green">→</span>
            <div className="px-4 py-2 bg-cyber-blue bg-opacity-20 text-cyber-blue rounded font-mono text-sm">
              Encrypted DB Query
            </div>
          </div>
          <div className="flex items-center gap-4 ml-24">
            <div className="px-4 py-2 bg-security-green bg-opacity-20 text-security-green rounded font-mono text-sm">
              Blockchain Log
            </div>
            <span className="text-2xl text-security-green">+</span>
            <div className="px-4 py-2 bg-security-green bg-opacity-20 text-security-green rounded font-mono text-sm">
              Audit Trail
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Standards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="cyber-card">
          <h3 className="text-xl font-bold text-security-green mb-4">Compliance Standards</h3>
          <ul className="space-y-3">
            {[
              { standard: 'GDPR', status: 'Compliant' },
              { standard: 'ISO 27001', status: 'Ready' },
              { standard: 'SOC 2', status: 'Audit Ready' },
              { standard: 'NIST CSF', status: 'Implemented' },
              { standard: 'PCI-DSS', status: 'Compatible' },
              { standard: 'National Security', status: 'Grade-A' },
            ].map((item, i) => (
              <li key={i} className="flex justify-between items-center p-2 bg-cyber-dark bg-opacity-50 rounded">
                <span>{item.standard}</span>
                <span className="text-security-green font-semibold">{item.status}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="cyber-card">
          <h3 className="text-xl font-bold text-security-green mb-4">Encryption Methods</h3>
          <ul className="space-y-3">
            {[
              { method: 'AES-256-CBC', use: 'Data at Rest' },
              { method: 'TLS 1.3', use: 'Data in Transit' },
              { method: 'SHA-256', use: 'Hashing' },
              { method: 'ECDSA', use: 'Digital Signatures' },
              { method: 'PBKDF2', use: 'Key Derivation' },
              { method: 'Post-Quantum', use: 'Future-Ready' },
            ].map((item, i) => (
              <li key={i} className="flex justify-between items-center p-2 bg-cyber-dark bg-opacity-50 rounded">
                <span className="font-mono text-sm">{item.method}</span>
                <span className="text-cyber-blue text-sm">{item.use}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Security Metrics */}
      <div className="cyber-card mt-8">
        <h3 className="text-xl font-bold text-security-green mb-6">Security Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { metric: 'Encryption Coverage', value: '100%' },
            { metric: 'Uptime SLA', value: '99.99%' },
            { metric: 'MTTR', value: '< 5 min' },
            { metric: 'Data Loss Risk', value: '0%' },
          ].map((item, i) => (
            <div key={i} className="p-4 bg-cyber-dark bg-opacity-50 rounded-lg text-center">
              <p className="text-gray-400 text-sm mb-2">{item.metric}</p>
              <p className="text-2xl font-bold text-security-green">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
