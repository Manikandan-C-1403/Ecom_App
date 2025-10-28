import { useState } from 'react'
import { Save, Upload } from 'lucide-react'

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    storeName: 'ApexMart',
    storeDescription: 'Your trusted online marketplace',
    storeEmail: 'support@apexmart.com',
    storePhone: '+1 (555) 123-4567',
    storeAddress: '123 Commerce St, Business City',
    currency: 'USD',
    language: 'en',
    timezone: 'America/New_York',
    allowGuestCheckout: true,
    enableEmailNotifications: true,
    enableSMSNotifications: false,
    maintenanceMode: false
  })

  const handleSave = () => {
    // TODO: Implement API call to save settings
    // Example: await axios.put('/api/admin/settings', settings)
  }

  const handleInputChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600">Configure your store settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4">General Information</h2>
          <div className="space-y-4">
            <div>
              <label className="form-label">Store Name</label>
              <input
                type="text"
                className="input"
                value={settings.storeName}
                onChange={(e) => handleInputChange('storeName', e.target.value)}
              />
            </div>
            <div>
              <label className="form-label">Store Description</label>
              <textarea
                className="input"
                rows={3}
                value={settings.storeDescription}
                onChange={(e) => handleInputChange('storeDescription', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="input"
                  value={settings.storeEmail}
                  onChange={(e) => handleInputChange('storeEmail', e.target.value)}
                />
              </div>
              <div>
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  className="input"
                  value={settings.storePhone}
                  onChange={(e) => handleInputChange('storePhone', e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="form-label">Address</label>
              <input
                type="text"
                className="input"
                value={settings.storeAddress}
                onChange={(e) => handleInputChange('storeAddress', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Store Configuration */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4">Store Configuration</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="form-label">Currency</label>
                <select
                  className="input"
                  value={settings.currency}
                  onChange={(e) => handleInputChange('currency', e.target.value)}
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="CAD">CAD (C$)</option>
                </select>
              </div>
              <div>
                <label className="form-label">Language</label>
                <select
                  className="input"
                  value={settings.language}
                  onChange={(e) => handleInputChange('language', e.target.value)}
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
            </div>
            <div>
              <label className="form-label">Timezone</label>
              <select
                className="input"
                value={settings.timezone}
                onChange={(e) => handleInputChange('timezone', e.target.value)}
              >
                <option value="America/New_York">Eastern Time</option>
                <option value="America/Chicago">Central Time</option>
                <option value="America/Denver">Mountain Time</option>
                <option value="America/Los_Angeles">Pacific Time</option>
              </select>
            </div>
          </div>
        </div>

        {/* Checkout Settings */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4">Checkout Settings</h2>
          <div className="space-y-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="mr-3"
                checked={settings.allowGuestCheckout}
                onChange={(e) => handleInputChange('allowGuestCheckout', e.target.checked)}
              />
              Allow guest checkout
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                className="mr-3"
                checked={settings.enableEmailNotifications}
                onChange={(e) => handleInputChange('enableEmailNotifications', e.target.checked)}
              />
              Enable email notifications
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                className="mr-3"
                checked={settings.enableSMSNotifications}
                onChange={(e) => handleInputChange('enableSMSNotifications', e.target.checked)}
              />
              Enable SMS notifications
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                className="mr-3"
                checked={settings.maintenanceMode}
                onChange={(e) => handleInputChange('maintenanceMode', e.target.checked)}
              />
              Maintenance mode
            </label>
          </div>
        </div>

        {/* Logo Upload */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4">Store Logo</h2>
          <div className="space-y-4">
            <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-gray-400 text-sm">Logo</span>
            </div>
            <button className="btn btn-outline flex items-center">
              <Upload className="w-4 h-4 mr-2" />
              Upload New Logo
            </button>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="btn btn-primary flex items-center"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Settings
        </button>
      </div>
    </div>
  )
}

export default AdminSettings
