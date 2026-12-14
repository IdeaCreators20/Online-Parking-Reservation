import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UserPanel from './pages/UserPanel';
import AdminPanel from './pages/AdminPanel';
import Payment from './pages/Payment';
import { getCurrentUser } from './utils/parking';

function ProtectedRoute({ children, allowedRoles }) {
  const user = getCurrentUser();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to={user.role === 'admin' ? '/admin' : '/user-panel'} replace />;
  return children;
}
export default function App() {
  return <BrowserRouter><Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/dashboard" element={<Navigate to="/" replace />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/user-panel" element={<ProtectedRoute allowedRoles={['user','admin']}><UserPanel /></ProtectedRoute>} />
    <Route path="/payment" element={<ProtectedRoute allowedRoles={['user','admin']}><Payment /></ProtectedRoute>} />
    <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminPanel /></ProtectedRoute>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></BrowserRouter>;
}
