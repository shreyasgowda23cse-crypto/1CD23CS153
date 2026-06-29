import { useState } from 'react'

export default function NotificationsPage() {
  const [notifications] = useState([
    { ID: 1, Type: 'Evaluation', Message: 'New evaluation submitted for John Doe', Timestamp: '2026-06-29 10:30' },
    { ID: 2, Type: 'Alert', Message: 'Pending evaluation for Jane Smith', Timestamp: '2026-06-29 09:15' },
    { ID: 3, Type: 'Info', Message: 'Dashboard updated with latest stats', Timestamp: '2026-06-29 08:00' },
    { ID: 4, Type: 'Warning', Message: 'Low participation from students', Timestamp: '2026-06-28 15:45' }
  ])

  return (
    <div className="container">
      <div className="page">
        <h1>Notifications</h1>
        
        <div className="grid">
          {notifications.map((n) => (
            <div key={n.ID} className="notif-item">
              <strong>{n.Type}</strong> - {n.Message}
              <div style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                {n.Timestamp}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}