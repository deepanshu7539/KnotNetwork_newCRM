import React from 'react';

function Security() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-2">Security Overview</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-lg font-medium text-gray-900 mb-2">Security Score</h4>
          <div className="text-3xl font-bold text-green-600 mb-1">98/100</div>
          <p className="text-sm text-gray-600">Excellent security posture</p>
        </div>
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-lg font-medium text-gray-900 mb-2">Active Sessions</h4>
          <div className="text-3xl font-bold text-blue-600 mb-1">24</div>
          <p className="text-sm text-gray-600">Current active users</p>
        </div>
      </div>
    </div>
  );
}

export default Security;


