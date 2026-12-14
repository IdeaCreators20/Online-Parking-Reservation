import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Dashboard.css';
import { getData, subscribeData, formatMoney, logout, getCurrentUser } from '../utils/parking';

function Dashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(getData());
  useEffect(() => subscribeData(() => setData(getData())), []);
  const counts = { free: data.spots.filter(s => s.status === 'free').length, occupied: data.spots.filter(s => s.status === 'occupied').length, reserved: data.spots.filter(s => s.status === 'reserved').length, repair: data.spots.filter(s => s.status === 'repair').length };
  const recentTraffic = data.traffic.slice(0, 8);

  const [user, setUser] = useState(() => {
    return getCurrentUser();
  });

  const handleLogout = () => {
    logout();
    setUser(null);
    navigate('/');
  };

  return (
    <>
      <div className="bg" aria-hidden="true"></div>

      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="logo">
              <div className="sign">P</div>
              <span>پارکینگ پاراستن</span>
            </div>
            <span className="brand-sub">سامانه مدیریت پارکینگ</span>
          </div>

          <div className="topbar-auth">
            {!user ? (
              <>
                <Link to="/login" className="auth-btn">ورود</Link>
                <Link to="/register" className="auth-btn auth-btn-primary">ثبت‌نام</Link>
              </>
            ) : (
              <>
                <Link
                  to={user.role === 'admin' ? '/admin' : '/user-panel'}
                  className="auth-btn auth-btn-primary"
                >
                  {user.role === 'admin' ? 'پنل مدیریت' : 'پنل کاربری'}
                </Link>
                <button type="button" onClick={handleLogout} className="auth-btn">
                  خروج
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="layout">
        {/* سایدبار (سمت راست) */}
        <aside className="glass user-panel">
          <div className="user">
            {user ? (
              <>
                <Link
                  to={user.role === 'admin' ? '/admin' : '/user-panel'}
                  className="user-name"
                >
                  {user.name}
                </Link>
                <p className="user-role">
                  {user.role === 'admin' ? 'مدیر سیستم (ادمین)' : 'کاربر عضو'}
                </p>
              </>
            ) : (
              <>
                <Link to="/login" className="user-name">کاربر مهمان</Link>
                <p className="user-role">برای رزرو وارد حساب شوید</p>
              </>
            )}
          </div>

          <div className="shift">
            <span>ساعت کاری</span>
            <span>۲۴ ساعته</span>
          </div>

          <nav className="menu">
            <Link to="/" className="active">داشبورد</Link>
            <Link to={user ? '/user-panel' : '/login'}>رزرواسیون آنلاین</Link>
            {user?.role === 'admin' && <Link to="/admin">پنل مدیریت ادمین</Link>}
            <a href="#">مدیریت تعرفه‌ها</a>
            <Link to={user ? '/user-panel' : '/login'}>گزارش‌های مالی</Link>
          </nav>

          <div className="menu-footer">
            {user ? (
              <button type="button" onClick={handleLogout} className="logout-link">
                خروج از حساب
              </button>
            ) : (
              <Link to="/login">ورود به حساب کاربری</Link>
            )}
          </div>
        </aside>

        <main className="content">
          <p className="muted">وضعیت لحظه‌ای ۵۰ جای پارک</p>

          <section className="stats">
            <div className="glass stat"><span className="bar free"></span><div><p className="muted">آزاد</p><p className="value">{counts.free} <small>/ ۵۰</small></p></div></div>
            <div className="glass stat"><span className="bar occupied"></span><div><p className="muted">پر</p><p className="value">{counts.occupied} <small>/ ۵۰</small></p></div></div>
            <div className="glass stat"><span className="bar reserved"></span><div><p className="muted">رزرو</p><p className="value">{counts.reserved} <small>/ ۵۰</small></p></div></div>
            <div className="glass stat"><span className="bar repair"></span><div><p className="muted">در حال تعمیرات</p><p className="value">{counts.repair} <small>/ ۵۰</small></p></div></div>
          </section>

          <section className="glass map">
            <div className="map-head">
              <h2>نقشه جای پارک‌ها</h2>
              <ul className="legend">
                <li><span className="dot free"></span>آزاد</li>
                <li><span className="dot occupied"></span>پر</li>
                <li><span className="dot reserved"></span>رزرو</li>
                <li><span className="dot repair"></span>در حال تعمیرات</li>
              </ul>
            </div>

            <div className="spots">
              {data.spots.map(spot => <div key={spot.id} className={`spot ${spot.status}`} title={spot.status === 'free' ? 'آزاد' : spot.status === 'occupied' ? 'پر' : spot.status === 'reserved' ? 'رزرو' : 'در حال تعمیرات'}>{spot.id}</div>)}
            </div>
          </section>

	</main>
      </div>
    </>
  );
}

export default Dashboard;
