import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';

function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('رمز عبور و تکرار آن یکسان نیستند.');
      return;
    }

    // ثبت کاربر جدید با نقش پیش‌فرض user (تا زمان اتصال به Django)
    const userData = {
      name: fullName.trim() || username.trim(),
      phone: phone.trim(),
      username: username.trim(),
      role: 'user',
    };

    localStorage.setItem('parking_user', JSON.stringify(userData));
    navigate('/user-panel');
  };

  return (
    <main className="register-page" dir="rtl">
      <section className="reg-card">
        <div className="reg-brand">
          <div className="reg-sign" aria-hidden="true">P</div>
          <span className="reg-brand-name">پارکینگ پاراستن</span>
          <p className="reg-welcome">ایجاد حساب کاربری جدید برای رانندگان</p>
        </div>

        <form className="reg-form" onSubmit={handleRegister}>
          <div className="reg-field">
            <label htmlFor="fullName">نام و نام خانوادگی</label>
            <input
              id="fullName"
              type="text"
              placeholder="مثلاً محمدعلی فتاح‌پور"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="reg-field">
            <label htmlFor="phone">شماره موبایل</label>
            <input
              id="phone"
              type="tel"
              dir="ltr"
              placeholder="09123456789"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="reg-field">
            <label htmlFor="reg-username">نام کاربری</label>
            <input
              id="reg-username"
              type="text"
              dir="ltr"
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="reg-row">
            <div className="reg-field">
              <label htmlFor="reg-password">رمز عبور</label>
              <input
                id="reg-password"
                type="password"
                dir="ltr"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="reg-field">
              <label htmlFor="reg-confirm">تکرار رمز عبور</label>
              <input
                id="reg-confirm"
                type="password"
                dir="ltr"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {error && <p className="reg-error">{error}</p>}

          <button type="submit" className="reg-btn">ثبت‌نام و ورود به پنل</button>
        </form>

        <div className="reg-divider">یا</div>

        <p className="reg-footer-link">
          قبلاً ثبت‌نام کرده‌اید؟{' '}
          <Link to="/login" className="reg-link">ورود به حساب</Link>
        </p>

        <p className="reg-footer-link" style={{ marginTop: '10px' }}>
          <Link to="/" className="reg-link">بازگشت به داشبورد</Link>
        </p>
      </section>

      <footer className="reg-copy">پارکینگ پاراستن © ۱۴۰۵</footer>
    </main>
  );
}

export default Register;