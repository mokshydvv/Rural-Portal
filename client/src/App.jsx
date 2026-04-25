import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SubmitComplaint from './pages/SubmitComplaint';
import MyComplaints from './pages/MyComplaints';
import AdminPanel from './pages/AdminPanel';
import Schemes from './pages/Schemes';
import Announcements from './pages/Announcements';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/submit-complaint" element={<SubmitComplaint />} />
          <Route path="/my-complaints" element={<MyComplaints />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/schemes" element={<Schemes />} />
          <Route path="/announcements" element={<Announcements />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;