'use client';

import React, { useState } from 'react';

export default function FraudMonitorPage() {
  const [selectedAlert, setSelectedAlert] = useState<number | null>(null);

  const alerts = [
    {
      id: 1,
      type: 'Abnormal Update Frequency',
      severity: 'High',
      location: 'Mumbai, Maharashtra',
      details: 'Multiple updates from different locations in 2 hours',
      timestamp: '2026-01-18 14:25',
      action: 'Auto-locked',
    },
    {
      id: 2,
      type: 'Geo-Location Mismatch',
      severity: 'Medium',
      location: 'Delhi, India → London, UK',
      details: 'Device jumped 6,700 km in 15 minutes',
      timestamp: '2026-01-18 12:50',
      action: 'Pending Review',
    },
    {
      id: 3,
      type: 'Operator Behavior Anomaly',
      severity: 'High',
      location: 'Bangalore, Karnataka',
      details: 'Access pattern differs from historical baseline by 87%',
      timestamp: '2026-01-18 10:30',
      action: 'Investigating',
    },
    {
      id: 4,
      type: 'Suspicious Device',
      severity: 'Medium',
      location: 'Kolkata, West Bengal',
      details: 'New device attempting to access account',
      timestamp: '2026-01-18 08:15',
      action: 'Verified',
    },
  ];

  const stats = [
    { label: 'Alerts (24h)', value: '342', trend: '-24.3%' },
    { label: 'Blocked Attempts', value: '1,248', trend: '+5.2%' },
    { label: 'Detection Rate', value: '99.7%', trend: 'Stable' },
    { label: 'Response Time', value: '0.3s', trend: '-12.1%' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-dark via-blue-900 to-cyber-dark p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-cyber-blue mb-2">🤖 AI Fraud Detection Monitor</h1>
        <p className="text-gray-400">Real-time anomaly detection and threat prevention</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="cyber-card">
            <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
            <h3 className="text-2xl font-bold text-cyber-blue">{stat.value}</h3>
            <p className={`text-xs mt-2 ${stat.trend.startsWith('-') ? 'text-green-400' : 'text-orange-400'}`}>
              {stat.trend}
            </p>
          </div>
        ))}
      </div>

      {/* Risk Heat Map */}
      <div className="cyber-card mb-8">
        <h3 className="text-lg font-bold text-security-green mb-4">🔥 Real-Time Risk Heat Map</h3>
        <div className="grid grid-cols-4 gap-2">
          {Array(16).fill(null).map((_, i) => {
            const riskLevel = Math.floor(Math.random() * 100);
            const color = riskLevel > 70 ? 'bg-alert-red' : riskLevel > 40 ? 'bg-orange-500' : 'bg-security-green';
            return (
              <div
                key={i}
                className={`h-16 ${color} rounded opacity-${70 + i * 2} flex items-center justify-center text-xs font-bold text-white`}
                title={`Risk: ${riskLevel}%`}
              >
                {riskLevel}%
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Alerts */}
      <div className="cyber-card">
        <h3 className="text-lg font-bold text-alert-red mb-4">🚨 Active Alerts</h3>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <button
              key={alert.id}
              onClick={() => setSelectedAlert(selectedAlert === alert.id ? null : alert.id)}
              className="w-full text-left p-4 bg-cyber-dark bg-opacity-50 border border-cyber-blue border-opacity-30 rounded-lg hover:border-opacity-50 transition"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      alert.severity === 'High' ? 'bg-alert-red bg-opacity-20 text-alert-red' : 'bg-orange-500 bg-opacity-20 text-orange-400'
                    }`}>
                      {alert.severity}
                    </span>
                    <h4 className="font-semibold text-cyber-blue">{alert.type}</h4>
                  </div>
                  <p className="text-sm text-gray-400 mb-1">📍 {alert.location}</p>
                  <p className="text-xs text-gray-500">{alert.timestamp}</p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-3 py-1 bg-cyber-blue bg-opacity-20 text-cyber-blue rounded text-xs">
                    {alert.action}
                  </span>
                </div>
              </div>

              {/* Expanded Details */}
              {selectedAlert === alert.id && (
                <div className="mt-4 pt-4 border-t border-cyber-blue border-opacity-20">
                  <p className="text-sm text-gray-300 mb-4">{alert.details}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="py-2 px-4 bg-security-green text-black rounded font-semibold hover:bg-opacity-90 transition">
                      Approve Access
                    </button>
                    <button className="py-2 px-4 bg-alert-red text-white rounded font-semibold hover:bg-opacity-90 transition">
                      Block & Investigate
                    </button>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ML Model Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <div className="cyber-card">
          <h3 className="text-lg font-bold text-security-green mb-4">Model Accuracy</h3>
          <div className="space-y-3">
            {[
              { metric: 'Precision', value: '98.2%' },
              { metric: 'Recall', value: '96.8%' },
              { metric: 'F1-Score', value: '97.5%' },
            ].map((m, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">{m.metric}</span>
                  <span className="text-security-green font-semibold">{m.value}</span>
                </div>
                <div className="w-full bg-cyber-dark rounded-full h-2">
                  <div
                    className="bg-security-green h-2 rounded-full"
                    style={{ width: m.value }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cyber-card">
          <h3 className="text-lg font-bold text-security-green mb-4">Detection Categories</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between p-2 bg-cyber-dark bg-opacity-50 rounded">
              <span>Frequency Anomalies</span>
              <span className="text-cyber-blue font-semibold">156</span>
            </div>
            <div className="flex justify-between p-2 bg-cyber-dark bg-opacity-50 rounded">
              <span>Geo-Location Mismatches</span>
              <span className="text-cyber-blue font-semibold">89</span>
            </div>
            <div className="flex justify-between p-2 bg-cyber-dark bg-opacity-50 rounded">
              <span>Device Anomalies</span>
              <span className="text-cyber-blue font-semibold">67</span>
            </div>
            <div className="flex justify-between p-2 bg-cyber-dark bg-opacity-50 rounded">
              <span>Operator Behavior</span>
              <span className="text-cyber-blue font-semibold">30</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
