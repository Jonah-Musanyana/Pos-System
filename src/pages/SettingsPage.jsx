import React from 'react'

function SettingsPage() {
  const settings = [
    { title: 'Store Info', icon: '🏬' },
    { title: 'Tax Rates', icon: '🧾' },
    { title: 'Payment', icon: '💳' },
    { title: 'Permissions', icon: '🔒' },
    { title: 'Notifications', icon: '🔔' }
  ];

  return (
    <div>
      <div className="settings-header mb-4">
        <h1>Settings</h1>
        <p>Configure your system options here.</p>
      </div>

      <div className="settings-grid">
        {settings.map((item) => (
          <div key={item.title} className="settings-card">
            <div className="settings-icon">{item.icon}</div>
            <div className="settings-title">{item.title}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SettingsPage