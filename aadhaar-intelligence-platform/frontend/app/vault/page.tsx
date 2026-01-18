'use client';

import React, { useState } from 'react';

export default function CitizenVaultPage() {
  const [activeTab, setActiveTab] = useState<'logs' | 'permissions' | 'health'>('logs');
  const [grantAccess, setGrantAccess] = useState(false);

  const accessLogs = [
    { timestamp: '2026-01-18 14:30', service: 'Banking Service', action: 'Data Read', duration: '2.5s', status: '✓' },
    { timestamp: '2026-01-18 13:15', service: 'Health Portal', action: 'Data Read', duration: '1.8s', status: '✓' },
    { timestamp: '2026-01-18 12:00', service: 'Education Dept', action: 'Verification', duration: '0.9s', status: '✓' },
    { timestamp: '2026-01-18 10:45', service: 'Transport Dept', action: 'Data Read', duration: '1.2s', status: '⚠️' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-dark via-blue-900 to-cyber-dark p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-cyber-blue mb-2">🔐 Citizen Identity Vault</h1>
        <p className="text-gray-400">Complete control over your digital identity</p>
      </div>

      {/* Identity Health Score */}
      <div className="cyber-card mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-security-green mb-2">Identity Health Score</h2>
            <p className="text-gray-400 mb-4">Your current digital identity security rating</p>
          </div>
          <div className="text-center">
            <div className="text-6xl font-bold text-security-green mb-2">94/100</div>
            <p className="text-sm text-gray-400">Excellent</p>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-sm mb-2">
            <span>Security Coverage</span>
            <span className="text-security-green">94%</span>
          </div>
          <div className="w-full bg-cyber-dark rounded-full h-2">
            <div className="bg-security-green h-2 rounded-full" style={{ width: '94%' }}></div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-cyber-blue border-opacity-20">
        {[
          { id: 'logs', label: '📋 Access Logs' },
          { id: 'permissions', label: '🔑 Permissions' },
          { id: 'health', label: '💪 Security Status' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-3 font-semibold transition ${
              activeTab === tab.id
                ? 'text-cyber-blue border-b-2 border-cyber-blue'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'logs' && (
        <div className="space-y-4">
          <div className="cyber-card">
            <h3 className="text-lg font-bold text-security-green mb-4">Recent Access Events</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-cyber-blue border-opacity-30">
                  <tr>
                    <th className="text-left py-3 text-gray-400">Timestamp</th>
                    <th className="text-left py-3 text-gray-400">Service</th>
                    <th className="text-left py-3 text-gray-400">Action</th>
                    <th className="text-left py-3 text-gray-400">Duration</th>
                    <th className="text-left py-3 text-gray-400">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {accessLogs.map((log, i) => (
                    <tr key={i} className="border-b border-cyber-blue border-opacity-10 hover:bg-cyber-blue hover:bg-opacity-5 transition">
                      <td className="py-3">{log.timestamp}</td>
                      <td className="py-3 text-cyber-blue">{log.service}</td>
                      <td className="py-3">{log.action}</td>
                      <td className="py-3">{log.duration}</td>
                      <td className="py-3">{log.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="text-center">
            <button className="text-cyber-blue hover:underline text-sm">
              Download Full Audit Log (PDF)
            </button>
          </div>
        </div>
      )}

      {activeTab === 'permissions' && (
        <div className="space-y-4">
          <button
            onClick={() => setGrantAccess(!grantAccess)}
            className="cyber-button mb-4"
          >
            + Grant Access to New Service
          </button>

          {grantAccess && (
            <div className="cyber-card mb-4">
              <h3 className="text-lg font-bold mb-4">Grant Access</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Service Name</label>
                  <input type="text" className="cyber-input" placeholder="Select service..." />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Permissions</label>
                  <div className="space-y-2">
                    {['Read', 'Verify', 'Share'].map((perm) => (
                      <label key={perm} className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 rounded" />
                        <span>{perm}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Expiry Date</label>
                  <input type="date" className="cyber-input" />
                </div>
                <button className="cyber-button w-full">Grant Access</button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { service: 'Banking Services', permissions: 'Read, Verify', expires: '2026-12-31' },
              { service: 'Health Portal', permissions: 'Read', expires: '2026-06-15' },
              { service: 'Education Dept', permissions: 'Read, Verify', expires: '2026-09-30' },
            ].map((perm, i) => (
              <div key={i} className="cyber-card p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-cyber-blue">{perm.service}</h4>
                    <p className="text-xs text-gray-400 mt-1">{perm.permissions}</p>
                  </div>
                  <button className="text-alert-red hover:text-red-400 text-sm">Revoke</button>
                </div>
                <p className="text-xs text-gray-500">Expires: {perm.expires}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'health' && (
        <div className="space-y-4">
          {[
            { check: 'MFA Enabled', status: '✓', color: 'text-security-green' },
            { check: 'Device Fingerprint', status: '✓', color: 'text-security-green' },
            { check: 'Encryption Status', status: '✓', color: 'text-security-green' },
            { check: 'Biometric Lock', status: '⚠️', color: 'text-orange-400' },
            { check: 'Blockchain Verification', status: '✓', color: 'text-security-green' },
          ].map((item, i) => (
            <div key={i} className="cyber-card p-4 flex justify-between items-center">
              <span className="font-semibold">{item.check}</span>
              <span className={`text-2xl ${item.color}`}>{item.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
