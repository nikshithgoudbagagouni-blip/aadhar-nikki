'use client';

import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const trendData = [
  { month: 'Jan', enrolments: 4000, updates: 2400, requests: 2200 },
  { month: 'Feb', enrolments: 3000, updates: 1398, requests: 2210 },
  { month: 'Mar', enrolments: 2000, updates: 9800, requests: 2290 },
  { month: 'Apr', enrolments: 2780, updates: 3908, requests: 2000 },
  { month: 'May', enrolments: 1890, updates: 4800, requests: 2181 },
  { month: 'Jun', enrolments: 2390, updates: 3800, requests: 2500 },
];

const regionalData = [
  { name: 'North', value: 35, color: '#0066CC' },
  { name: 'South', value: 25, color: '#00D084' },
  { name: 'East', value: 20, color: '#FF9500' },
  { name: 'West', value: 20, color: '#FF3B30' },
];

export default function TrendsPage() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-dark via-blue-900 to-cyber-dark p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-cyber-blue mb-2">📊 Aadhaar Trends Dashboard</h1>
        <p className="text-gray-400">Real-time analytics and predictive insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Enrolments', value: '145M+', trend: '+12.5%' },
          { label: 'Updates (Month)', value: '2.3M', trend: '+8.2%' },
          { label: 'Active Users', value: '98.7%', trend: 'Stable' },
          { label: 'Fraud Attempts', value: '342', trend: '-24.3%' },
        ].map((metric, i) => (
          <div key={i} className="cyber-card">
            <p className="text-gray-400 text-sm mb-2">{metric.label}</p>
            <h3 className="text-2xl font-bold text-cyber-blue">{metric.value}</h3>
            <p className={`text-xs mt-2 ${metric.trend.startsWith('-') ? 'text-green-400' : 'text-orange-400'}`}>
              {metric.trend}
            </p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Enrolment Trends */}
        <div className="cyber-card">
          <h3 className="text-lg font-bold text-security-green mb-4">Enrolment & Update Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 102, 204, 0.2)" />
              <XAxis dataKey="month" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip contentStyle={{ backgroundColor: '#0A0E27', border: '1px solid #0066CC' }} />
              <Area type="monotone" dataKey="enrolments" stroke="#0066CC" fill="#0066CC" fillOpacity={0.3} />
              <Area type="monotone" dataKey="updates" stroke="#00D084" fill="#00D084" fillOpacity={0.2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Regional Distribution */}
        <div className="cyber-card">
          <h3 className="text-lg font-bold text-security-green mb-4">Regional Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={regionalData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                dataKey="value"
                label
              >
                {regionalData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Advanced Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Age Demographics */}
        <div className="cyber-card">
          <h3 className="text-lg font-bold text-security-green mb-4">Age Demographics</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={[
              { age: '0-18', count: 85000 },
              { age: '18-35', count: 120000 },
              { age: '35-60', count: 95000 },
              { age: '60+', count: 45000 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 102, 204, 0.2)" />
              <XAxis dataKey="age" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip contentStyle={{ backgroundColor: '#0A0E27', border: '1px solid #0066CC' }} />
              <Bar dataKey="count" fill="#0066CC" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Prediction Model */}
        <div className="cyber-card">
          <h3 className="text-lg font-bold text-security-green mb-4">12-Month Forecast</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 102, 204, 0.2)" />
              <XAxis dataKey="month" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip contentStyle={{ backgroundColor: '#0A0E27', border: '1px solid #0066CC' }} />
              <Line type="monotone" dataKey="requests" stroke="#00D084" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Risk Zones */}
      <div className="cyber-card mt-8">
        <h3 className="text-lg font-bold text-alert-red mb-4">🚨 Risk Zones Detection</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { zone: 'Zone A', riskScore: '85%', status: 'High', desc: 'Abnormal update frequency' },
            { zone: 'Zone B', riskScore: '42%', status: 'Medium', desc: 'Geo-location anomalies' },
            { zone: 'Zone C', riskScore: '12%', status: 'Low', desc: 'Normal activity' },
          ].map((risk, i) => (
            <div key={i} className="p-4 bg-cyber-dark bg-opacity-50 border border-cyber-blue border-opacity-30 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">{risk.zone}</span>
                <span className={`cyber-badge ${risk.status === 'High' ? 'bg-alert-red text-alert-red' : 'bg-security-green text-security-green'}`}>
                  {risk.status}
                </span>
              </div>
              <div className="text-2xl font-bold text-cyber-blue mb-1">{risk.riskScore}</div>
              <p className="text-xs text-gray-400">{risk.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
