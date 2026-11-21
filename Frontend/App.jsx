import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// وارد کردن تمام صفحات از پوشه pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UserPanel from './pages/UserPanel';
import AdminPanel from './pages/AdminPanel';
import Payment from './pages/Payment';

function ProtectedRoute({ children, allowedRoles }) {
  const saved = localStorage.getItem('parking_user');
  const user = saved ? JSON.parse(saved) : null;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* صفحه اول عمومی (داشبورد) */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Navigate to="/" replace />} />

        {/* ورود و ثبت‌نام */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* پنل کاربری و پرداخت (فقط اعضای وارد شده) */}
        <Route
          path="/user-panel"
          element={
            <ProtectedRoute allowedRoles={['user', 'admin']}>
              <UserPanel />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment"
          element={
            <ProtectedRoute allowedRoles={['user', 'admin']}>
              <Payment />
            </ProtectedRoute>
          }
        />

        {/* پنل مدیریت (فقط ادمین) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminPanel />
            </ProtectedRoute>
          }
        />

        {/* هدایت آدرس‌های نامعتبر به صفحه اول */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;