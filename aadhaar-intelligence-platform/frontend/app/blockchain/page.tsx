'use client';

import React, { useState } from 'react';

export default function BlockchainLogPage() {
  const [selectedTx, setSelectedTx] = useState<number | null>(null);

  const ledgerEntries = [
    {
      id: 1,
      hash: '0x3f2d3c1e9b7a2f5c8d1e3a6b9c0f2d5e',
      timestamp: '2026-01-18 14:45:23',
      type: 'Address Update',
      details: 'Address changed from Mumbai to Pune',
      status: 'Verified',
      chain: 'Block #45329',
    },
    {
      id: 2,
      hash: '0xa1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
      timestamp: '2026-01-18 12:30:15',
      type: 'Phone Update',
      details: 'Phone number verified and updated',
      status: 'Verified',
      chain: 'Block #45328',
    },
    {
      id: 3,
      hash: '0x5c4d3e2f1g0h9i8j7k6l5m4n3o2p1q0r',
      timestamp: '2026-01-18 10:15:42',
      type: 'Email Verification',
      details: 'Email address verified',
      status: 'Verified',
      chain: 'Block #45327',
    },
    {
      id: 4,
      hash: '0x9z8y7x6w5v4u3t2s1r0q9p8o7n6m5l4k',
      timestamp: '2026-01-18 08:00:55',
      type: 'Biometric Update',
      details: 'Fingerprint biometric updated',
      status: 'Verified',
      chain: 'Block #45326',
    },
  ];

  const stats = [
    { label: 'Total Transactions', value: '1,245,890', color: 'text-cyber-blue' },
    { label: 'Chain Integrity', value: '100%', color: 'text-security-green' },
    { label: 'Verification Speed', value: '0.2s', color: 'text-security-green' },
    { label: 'Failed Verifications', value: '0', color: 'text-orange-400' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-dark via-blue-900 to-cyber-dark p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-cyber-blue mb-2">⛓️ Blockchain Ledger Viewer</h1>
        <p className="text-gray-400">Immutable identity update records with cryptographic verification</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="cyber-card">
            <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
            <h3 className={`text-2xl font-bold ${stat.color}`}>{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Blockchain Visualization */}
      <div className="cyber-card mb-8">
        <h3 className="text-lg font-bold text-security-green mb-6">🔗 Immutable Chain Structure</h3>
        <div className="space-y-4">
          {[
            { block: '45329', hash: '0x3f2d...', parent: '0x5a8c...', txCount: 12 },
            { block: '45328', hash: '0xa1b2...', parent: '0x7e1f...', txCount: 8 },
            { block: '45327', hash: '0x5c4d...', parent: '0x2b9a...', txCount: 15 },
          ].map((block, i) => (
            <div key={i} className="relative">
              <div className="p-4 bg-cyber-dark bg-opacity-50 border border-cyber-blue border-opacity-30 rounded-lg">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Block</p>
                    <p className="font-mono text-cyber-blue font-bold">{block.block}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Hash</p>
                    <p className="font-mono text-security-green text-sm">{block.hash}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Parent Hash</p>
                    <p className="font-mono text-orange-400 text-sm">{block.parent}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Transactions</p>
                    <p className="font-bold text-cyber-blue">{block.txCount}</p>
                  </div>
                </div>
              </div>
              {i < 2 && (
                <div className="flex justify-center py-2">
                  <div className="text-2xl text-cyber-blue">⬇️</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Transaction Log */}
      <div className="cyber-card">
        <h3 className="text-lg font-bold text-security-green mb-4">📝 Identity Update Audit Trail</h3>
        <div className="space-y-3">
          {ledgerEntries.map((entry) => (
            <button
              key={entry.id}
              onClick={() => setSelectedTx(selectedTx === entry.id ? null : entry.id)}
              className="w-full text-left p-4 bg-cyber-dark bg-opacity-50 border border-cyber-blue border-opacity-30 rounded-lg hover:border-opacity-50 transition"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="cyber-badge">{entry.type}</span>
                  <span className="font-mono text-xs text-gray-500">{entry.chain}</span>
                </div>
                <span className="text-security-green text-sm font-semibold">✓ {entry.status}</span>
              </div>
              <p className="text-sm text-gray-300 mb-2">{entry.details}</p>
              <div className="flex justify-between text-xs text-gray-500">
                <span className="font-mono">{entry.hash}</span>
                <span>{entry.timestamp}</span>
              </div>

              {/* Expanded Details */}
              {selectedTx === entry.id && (
                <div className="mt-4 pt-4 border-t border-cyber-blue border-opacity-20 space-y-3">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Transaction Hash</p>
                    <p className="font-mono text-cyber-blue break-all">{entry.hash}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Block Details</p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-gray-400">Block:</span> {entry.chain}
                      </div>
                      <div>
                        <span className="text-gray-400">Status:</span> <span className="text-security-green">✓ Verified</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Cryptographic Verification</p>
                    <p className="text-xs text-security-green">SHA-256 ✓ | Consensus ✓ | Tamper-Proof ✓</p>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button className="flex-1 py-2 px-3 bg-cyber-blue text-white rounded text-sm hover:bg-blue-700 transition">
                      View Full Details
                    </button>
                    <button className="flex-1 py-2 px-3 bg-cyber-dark border border-cyber-blue rounded text-sm hover:border-opacity-100 transition">
                      Download Certificate
                    </button>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Blockchain Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        <div className="cyber-card">
          <h3 className="text-lg font-bold text-security-green mb-4">🛡️ Security Properties</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2">
              <span className="text-security-green">✓</span>
              <span>Immutable Records</span>
            </li>
            <li className="flex gap-2">
              <span className="text-security-green">✓</span>
              <span>SHA-256 Hashing</span>
            </li>
            <li className="flex gap-2">
              <span className="text-security-green">✓</span>
              <span>Consensus Validation</span>
            </li>
            <li className="flex gap-2">
              <span className="text-security-green">✓</span>
              <span>Tamper Detection</span>
            </li>
          </ul>
        </div>

        <div className="cyber-card">
          <h3 className="text-lg font-bold text-security-green mb-4">⏱️ Performance</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Block Time</span>
                <span className="text-cyber-blue">12 sec</span>
              </div>
              <div className="w-full bg-cyber-dark rounded-full h-2">
                <div className="bg-cyber-blue h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Throughput</span>
                <span className="text-cyber-blue">1000 tx/s</span>
              </div>
              <div className="w-full bg-cyber-dark rounded-full h-2">
                <div className="bg-cyber-blue h-2 rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="cyber-card">
          <h3 className="text-lg font-bold text-security-green mb-4">📊 Network Health</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between p-2 bg-cyber-dark bg-opacity-50 rounded">
              <span className="text-gray-400">Validator Nodes</span>
              <span className="text-security-green font-bold">128</span>
            </div>
            <div className="flex justify-between p-2 bg-cyber-dark bg-opacity-50 rounded">
              <span className="text-gray-400">Network Uptime</span>
              <span className="text-security-green font-bold">99.99%</span>
            </div>
            <div className="flex justify-between p-2 bg-cyber-dark bg-opacity-50 rounded">
              <span className="text-gray-400">Sync Status</span>
              <span className="text-security-green font-bold">✓ Optimal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
