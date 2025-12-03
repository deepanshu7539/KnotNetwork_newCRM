import React from 'react';

function Analytics() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-2">Analytics Dashboard</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-lg font-medium text-gray-900 mb-2">User Growth</h4>
          <div className="text-3xl font-bold text-purple-600 mb-1">+15.3%</div>
          <p className="text-sm text-gray-600">This month</p>
        </div>
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-lg font-medium text-gray-900 mb-2">System Performance</h4>
          <div className="text-3xl font-bold text-green-600 mb-1">99.9%</div>
          <p className="text-sm text-gray-600">Uptime this month</p>
        </div>
      </div>
    </div>
  );
}

export default Analytics;


