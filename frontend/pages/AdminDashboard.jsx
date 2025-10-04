import { useState } from 'react';
import AdminNotifications from '../components/AdminNotifications';
import Metrics from '../components/Metrics';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('metrics');

  return (
    <div className="w-full mx-auto">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800 tracking-tight text-center">
        Admin{' '}
        <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Dashboard
        </span>
      </h1>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <div className="sm:hidden">
            <select
              className="block w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
            >
              <option value="metrics">Metrics</option>
              <option value="notifications">Pending Approvals</option>
            </select>
          </div>
          <div className="hidden sm:block">
            <nav className="flex space-x-4" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('metrics')}
                className={`${
                  activeTab === 'metrics'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-500 hover:text-gray-700'
                } px-3 py-2 font-medium text-sm rounded-md`}
              >
                Metrics
              </button>
              <button
                onClick={() => setActiveTab('notifications')}
                className={`${
                  activeTab === 'notifications'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-500 hover:text-gray-700'
                } px-3 py-2 font-medium text-sm rounded-md`}
              >
                Pending Approvals
              </button>
            </nav>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            {activeTab === 'metrics' ? <Metrics /> : <AdminNotifications />}
          </div>
        </div>
      </div>
    </div>
  );
}
