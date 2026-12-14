import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../utils/auth';
import './Login.css';
export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const handleLogin = async (e) => {
    e.preventDefault(); setError(''); setBusy(true);
    try { const user = await login(username, password); navigate(user.role === 'admin' ? '/admin' : '/user-panel'); }
    catch (err) { setError(err.message || 'ورود انجام نشد.'); }
    finally { setBusy(false); }
  };
  return <main className="page"><section className="card">
    <div className="brand"><div className="parking-sign">P</div><span className="brand-name" dir="rtl">پارکینگ پاراستن</span><p className="welcome">Welcome, please login to the system.</p></div>
    <form className="form" onSubmit={handleLogin}>
      <div className="field"><label htmlFor="username">Username</label><input id="username" autoComplete="username" placeholder="نام کاربری" value={username} onChange={e=>setUsername(e.target.value)} required /></div>
      <div className="field"><label htmlFor="password">Password</label><input id="password" type="password" autoComplete="current-password" placeholder="رمز عبور" value={password} onChange={e=>setPassword(e.target.value)} required /></div>
      {error && <p role="alert" style={{color:'#dc2626',fontSize:13}}>{error}</p>}
      <button type="submit" className="btn" disabled={busy}>{busy ? 'در حال ورود...' : 'Login'}</button>
    </form>
    <div className="divider">or</div><p className="register-text" dir="rtl">حساب کاربری ندارید؟</p>
    <Link to="/register" className="btn-register" dir="rtl">ثبت‌نام در سامانه (Sign Up)</Link>
    <p className="register" style={{marginTop:16}}><Link to="/" className="link" dir="rtl">بازگشت به داشبورد</Link></p>
  </section><footer dir="rtl">پارکینگ پاراستن © ۱۴۰۵</footer></main>;
}
