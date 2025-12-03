import React from 'react';

function SystemStatus({ systemStatus = [] }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">System Status</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {systemStatus.map((s, i) => (
          <div key={i} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-medium text-gray-900">{s.name}</h4>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${s.status === 'online' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{s.status}</div>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Uptime:</span>
              <span className="font-medium">{s.uptime}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SystemStatus;


