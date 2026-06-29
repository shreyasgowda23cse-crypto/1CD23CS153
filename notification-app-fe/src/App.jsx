import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useState } from 'react'
import './App.css'

// HOME PAGE
function Home() {
  return (
    <div className="container">
      <div className="page">
        <h1>Welcome to Campus Evaluation System</h1>
        <p>Manage student evaluations and notifications efficiently.</p>
        
        <div className="grid">
          <div className="card">
            <h3>📋 Evaluations</h3>
            <p>Submit and manage student evaluations with ease.</p>
          </div>
          <div className="card">
            <h3>🔔 Notifications</h3>
            <p>Stay updated with real-time notifications.</p>
          </div>
          <div className="card">
            <h3>📊 Dashboard</h3>
            <p>View comprehensive evaluation statistics.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// DASHBOARD PAGE
function Dashboard() {
  const [stats] = useState({
    totalEvaluations: 45,
    averageRating: 8.2,
    totalStudents: 150,
    pendingEvaluations: 12
  })

  return (
    <div className="container">
      <div className="page">
        <h1>Dashboard</h1>
        
        <div className="grid">
          <div className="card">
            <h3>Total Evaluations</h3>
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#007bff' }}>
              {stats.totalEvaluations}
            </p>
          </div>
          <div className="card">
            <h3>Average Rating</h3>
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#007bff' }}>
              {stats.averageRating}/10
            </p>
          </div>
          <div className="card">
            <h3>Total Students</h3>
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#007bff' }}>
              {stats.totalStudents}
            </p>
          </div>
          <div className="card">
            <h3>Pending Evaluations</h3>
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#007bff' }}>
              {stats.pendingEvaluations}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// EVALUATIONS PAGE
function Evaluations() {
  const [formData, setFormData] = useState({
    studentId: '',
    rating: 5,
    comments: '',
    category: 'general'
  })
  const [students] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
  ])
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setMessage('✅ Evaluation submitted successfully!')
    setFormData({ studentId: '', rating: 5, comments: '', category: 'general' })
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <div className="container">
      <div className="page">
        <h1>Evaluations</h1>
        
        <div className="grid">
          <div>
            <h2>Submit Evaluation</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Student ID:</label>
                <input
                  type="text"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Category:</label>
                <select name="category" value={formData.category} onChange={handleChange}>
                  <option value="general">General</option>
                  <option value="academic">Academic</option>
                  <option value="conduct">Conduct</option>
                </select>
              </div>

              <div className="form-group">
                <label>Rating (1-10):</label>
                <input
                  type="number"
                  name="rating"
                  min="1"
                  max="10"
                  value={formData.rating}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Comments:</label>
                <textarea
                  name="comments"
                  value={formData.comments}
                  onChange={handleChange}
                  rows="4"
                ></textarea>
              </div>

              <button type="submit">Submit Evaluation</button>
              {message && <div className="success">{message}</div>}
            </form>
          </div>

          <div>
            <h2>Students</h2>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

// NOTIFICATIONS PAGE
function NotificationsPage() {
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

// MAIN APP
function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <h1>📚 Campus Evaluation</h1>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/evaluations">Evaluations</Link>
        <Link to="/notifications">Notifications</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/evaluations" element={<Evaluations />} />
        <Route path="/notifications" element={<NotificationsPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App