import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    const isAdmin = username.trim().toLowerCase() === 'admin';
    const userData = {
      name: isAdmin ? 'محمدعلی فتاح‌پور (مدیر)' : username.trim(),
      role: isAdmin ? 'admin' : 'user',
    };

    localStorage.setItem('parking_user', JSON.stringify(userData));

    if (isAdmin) {
      navigate('/admin');
    } else {
      navigate('/user-panel');
    }
  };

  return (
    <main className="page">
      <section className="card">
        <div className="brand">
          <div className="parking-sign" aria-hidden="true">P</div>
          <span className="brand-name" dir="rtl">پارکینگ پاراستن</span>
          <p className="welcome">Welcome, please login to the system.</p>
        </div>

        <form className="form" onSubmit={handleLogin}>
          <div className="field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              autoComplete="username"
              placeholder="Enter username (or 'admin')"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="row">
            <label className="remember">
              <input type="checkbox" defaultChecked />
              Remember me
            </label>
            <a href="#" className="link">Forgot password?</a>
          </div>

          <button type="submit" className="btn">Login</button>
        </form>

        <div className="divider">or</div>

        <p className="register-text" dir="rtl">حساب کاربری ندارید؟</p>
        <Link to="/register" className="btn-register" dir="rtl">
          ثبت‌نام در سامانه (Sign Up)
        </Link>

        <p className="register" style={{ marginTop: '16px' }}>
          <Link to="/" className="link" dir="rtl">بازگشت به داشبورد</Link>
        </p>
      </section>

      <footer dir="rtl">پارکینگ پاراستن © 2026</footer>
    </main>
  );
}

export default Login;