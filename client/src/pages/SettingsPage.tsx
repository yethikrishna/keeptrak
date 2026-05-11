import React from 'react';
import Layout from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';

const SettingsPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600">Manage your account and preferences</p>
        </div>

        {/* Profile Section */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Profile</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-600">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-semibold text-gray-900">{user?.name}</p>
                <p className="text-gray-600">{user?.email}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Account Section */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h2>
          <div className="space-y-4">
            <div>
              <label className="label">Full Name</label>
              <input
                type="text"
                value={user?.name || ''}
                disabled
                className="input bg-gray-50"
              />
              <p className="mt-1 text-sm text-gray-500">Name editing coming soon</p>
            </div>
            <div>
              <label className="label">Email Address</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="input bg-gray-50"
              />
              <p className="mt-1 text-sm text-gray-500">Email editing coming soon</p>
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Security</h2>
          <div className="space-y-4">
            <div>
              <label className="label">Password</label>
              <input
                type="password"
                value="••••••••"
                disabled
                className="input bg-gray-50"
              />
              <p className="mt-1 text-sm text-gray-500">Password change coming soon</p>
            </div>
          </div>
        </div>

        {/* Data Section */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Data Management</h2>
          <p className="text-gray-600 mb-4">
            Your data is stored locally in an SQLite database. All your financial information
            remains private and secure.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">💾 Offline-First</h3>
            <p className="text-sm text-gray-600">
              KEEPTRAK is designed to work offline-first. Your data never leaves your server
              unless you explicitly export it.
            </p>
          </div>
        </div>

        {/* About Section */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">About KEEPTRAK</h2>
          <div className="space-y-2 text-gray-600">
            <p>
              <strong>Version:</strong> 1.0.0
            </p>
            <p>
              A simple, private, offline-first tool for solo founders and small teams
              to track finances, invoices, and client contracts.
            </p>
            <p className="text-sm text-gray-500">
              Built with ❤️ for independent creators.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SettingsPage;