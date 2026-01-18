'use client';

import React from 'react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = React.useState<'users' | 'system' | 'logs'>('users');

  const systemStats = [
    { label: 'Active Users', value: '2,450', trend: '+5.2%' },
    { label: 'API Requests (24h)', value: '8.5M', trend: '+12.1%' },
    { label: 'Blocked Attacks', value: '342', trend: '-24.3%' },
    { label: 'System Health', value: '99.99%', trend: 'Optimal' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-dark via-blue-900 to-cyber-dark p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-cyber-blue mb-2">👨‍💼 Admin Panel</h1>
        <p className="text-gray-400">System administration and monitoring</p>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {systemStats.map((stat, i) => (
          <div key={i} className="cyber-card">
            <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
            <h3 className="text-2xl font-bold text-cyber-blue">{stat.value}</h3>
            <p className={`text-xs mt-2 ${stat.trend.startsWith('-') ? 'text-green-400' : 'text-orange-400'}`}>
              {stat.trend}
            </p>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-4 mb-8 border-b border-cyber-blue border-opacity-20">
        {[
          { id: 'users', label: '👥 Users' },
          { id: 'system', label: '⚙️ System' },
          { id: 'logs', label: '📋 Logs' },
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
      {activeTab === 'users' && (
        <div className="cyber-card">
          <h3 className="text-lg font-bold text-security-green mb-4">User Management</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-cyber-blue border-opacity-30">
                <tr>
                  <th className="text-left py-3 text-gray-400">Email</th>
                  <th className="text-left py-3 text-gray-400">Role</th>
                  <th className="text-left py-3 text-gray-400">Status</th>
                  <th className="text-left py-3 text-gray-400">Last Login</th>
                  <th className="text-left py-3 text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { email: 'admin@aadhaar.gov.in', role: 'Admin', status: 'Active', login: '2 min ago' },
                  { email: 'analyst@aadhaar.gov.in', role: 'Analyst', status: 'Active', login: '1 hour ago' },
                  { email: 'citizen@example.com', role: 'Citizen', status: 'Active', login: '5 min ago' },
                ].map((user, i) => (
                  <tr key={i} className="border-b border-cyber-blue border-opacity-10 hover:bg-cyber-blue hover:bg-opacity-5">
                    <td className="py-3">{user.email}</td>
                    <td className="py-3 text-cyber-blue">{user.role}</td>
                    <td className="py-3">
                      <span className="px-2 py-1 bg-security-green bg-opacity-20 text-security-green rounded text-xs">
                        {user.status}
                      </span>
                    </td>
                    <td className="py-3 text-gray-400">{user.login}</td>
                    <td className="py-3">
                      <button className="text-cyber-blue hover:underline text-xs mr-2">Edit</button>
                      <button className="text-alert-red hover:underline text-xs">Disable</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'system' && (
        <div className="space-y-4">
          <div className="cyber-card">
            <h3 className="text-lg font-bold text-security-green mb-4">System Configuration</h3>
            <div className="space-y-3">
              {[
                { key: 'Database', value: 'PostgreSQL 14', status: 'Connected' },
                { key: 'Cache', value: 'Redis 7', status: 'Connected' },
                { key: 'Message Queue', value: 'RabbitMQ', status: 'Connected' },
                { key: 'Blockchain', value: 'Private PoA', status: 'Synced' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-cyber-dark bg-opacity-50 rounded">
                  <div>
                    <p className="font-semibold">{item.key}</p>
                    <p className="text-xs text-gray-400">{item.value}</p>
                  </div>
                  <span className="px-3 py-1 bg-security-green bg-opacity-20 text-security-green rounded text-xs">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="cyber-card">
            <h3 className="text-lg font-bold text-security-green mb-4">Performance</h3>
            <div className="space-y-3">
              {[
                { metric: 'CPU Usage', value: '42%' },
                { metric: 'Memory Usage', value: '58%' },
                { metric: 'Disk Usage', value: '72%' },
                { metric: 'Network I/O', value: '320 Mbps' },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">{item.metric}</span>
                    <span className="text-cyber-blue font-semibold">{item.value}</span>
                  </div>
                  <div className="w-full bg-cyber-dark rounded-full h-2">
                    <div
                      className="bg-cyber-blue h-2 rounded-full"
                      style={{ width: item.value }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="cyber-card">
          <h3 className="text-lg font-bold text-security-green mb-4">System Logs</h3>
          <div className="space-y-2 text-sm font-mono max-h-96 overflow-y-auto">
            {[
              { time: '2026-01-18 15:45:23', level: 'INFO', message: 'User authentication successful' },
              { time: '2026-01-18 15:44:12', level: 'WARNING', message: 'High memory usage detected' },
              { time: '2026-01-18 15:43:45', level: 'INFO', message: 'Database backup completed' },
              { time: '2026-01-18 15:42:30', level: 'ERROR', message: 'Failed login attempt - rate limited' },
              { time: '2026-01-18 15:41:15', level: 'INFO', message: 'API gateway restarted' },
            ].map((log, i) => (
              <div
                key={i}
                className={`p-2 rounded ${
                  log.level === 'ERROR'
                    ? 'bg-alert-red bg-opacity-10'
                    : log.level === 'WARNING'
                    ? 'bg-orange-500 bg-opacity-10'
                    : 'bg-cyber-dark bg-opacity-50'
                }`}
              >
                <span className="text-gray-500">[{log.time}]</span>{' '}
                <span
                  className={
                    log.level === 'ERROR'
                      ? 'text-alert-red'
                      : log.level === 'WARNING'
                      ? 'text-orange-400'
                      : 'text-security-green'
                  }
                >
                  {log.level}
                </span>{' '}
                <span className="text-gray-300">{log.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
