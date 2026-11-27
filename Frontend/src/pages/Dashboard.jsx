import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('parking_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem('parking_user');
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
            <div className="glass stat"><span className="bar free"></span><div><p className="muted">آزاد</p><p className="value">۲۳ <small>/ ۵۰</small></p></div></div>
            <div className="glass stat"><span className="bar occupied"></span><div><p className="muted">پر</p><p className="value">۱۸ <small>/ ۵۰</small></p></div></div>
            <div className="glass stat"><span className="bar reserved"></span><div><p className="muted">رزرو</p><p className="value">۵ <small>/ ۵۰</small></p></div></div>
            <div className="glass stat"><span className="bar repair"></span><div><p className="muted">در حال تعمیرات</p><p className="value">۴ <small>/ ۵۰</small></p></div></div>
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
              <div className="spot free" title="آزاد">P01</div>
              <div className="spot occupied" title="پر">P02</div>
              <div className="spot free" title="آزاد">P03</div>
              <div className="spot free" title="آزاد">P04</div>
              <div className="spot free" title="آزاد">P05</div>
              <div className="spot occupied" title="پر">P06</div>
              <div className="spot occupied" title="پر">P07</div>
              <div className="spot occupied" title="پر">P08</div>
              <div className="spot free" title="آزاد">P09</div>
              <div className="spot free" title="آزاد">P10</div>
              <div className="spot free" title="آزاد">P11</div>
              <div className="spot free" title="آزاد">P12</div>
              <div className="spot occupied" title="پر">P13</div>
              <div className="spot free" title="آزاد">P14</div>
              <div className="spot reserved" title="رزرو">P15</div>
              <div className="spot reserved" title="رزرو">P16</div>
              <div className="spot free" title="آزاد">P17</div>
              <div className="spot occupied" title="پر">P18</div>
              <div className="spot free" title="آزاد">P19</div>
              <div className="spot repair" title="در حال تعمیرات">P20</div>
              <div className="spot occupied" title="پر">P21</div>
              <div className="spot occupied" title="پر">P22</div>
              <div className="spot repair" title="در حال تعمیرات">P23</div>
              <div className="spot free" title="آزاد">P24</div>
              <div className="spot occupied" title="پر">P25</div>
              <div className="spot repair" title="در حال تعمیرات">P26</div>
              <div className="spot reserved" title="رزرو">P27</div>
              <div className="spot free" title="آزاد">P28</div>
              <div className="spot occupied" title="پر">P29</div>
              <div className="spot free" title="آزاد">P30</div>
              <div className="spot occupied" title="پر">P31</div>
              <div className="spot free" title="آزاد">P32</div>
              <div className="spot occupied" title="پر">P33</div>
              <div className="spot free" title="آزاد">P34</div>
              <div className="spot reserved" title="رزرو">P35</div>
              <div className="spot occupied" title="پر">P36</div>
              <div className="spot free" title="آزاد">P37</div>
              <div className="spot occupied" title="پر">P38</div>
              <div className="spot free" title="آزاد">P39</div>
              <div className="spot repair" title="در حال تعمیرات">P40</div>
              <div className="spot occupied" title="پر">P41</div>
              <div className="spot free" title="آزاد">P42</div>
              <div className="spot free" title="آزاد">P43</div>
              <div className="spot occupied" title="پر">P44</div>
              <div className="spot free" title="آزاد">P45</div>
              <div className="spot occupied" title="پر">P46</div>
              <div className="spot free" title="آزاد">P47</div>
              <div className="spot reserved" title="رزرو">P48</div>
              <div className="spot occupied" title="پر">P49</div>
              <div className="spot free" title="آزاد">P50</div>
            </div>
          </section>

          <section className="glass traffic">
            <h2>آخرین ترددها</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>شماره پلاک</th>
                    <th>نام راننده</th>
                    <th>ساعت ورود</th>
                    <th>مدت توقف</th>
                    <th>وضعیت</th>
                    <th>هزینه (تومان)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>۱۱ ب ۴۳۲ ایران ۸۹</td><td>محمدعلی فتاح‌پور</td><td>۱۰:۱۵</td><td>۲ ساعت</td><td className="parked">در حال توقف</td><td>۵۵٬۰۰۰</td></tr>
                  <tr><td>۲۲ د ۶۷۸ ایران ۳۴</td><td>سجاد علوی</td><td>۰۹:۳۰</td><td>۳٫۵ ساعت</td><td className="paid">تسویه شده</td><td>۹۰٬۰۰۰</td></tr>
                  <tr><td>۲۲ د ۴۳۷ ایران ۸۹</td><td>سالار یوسفی</td><td>۰۹:۲۳</td><td>۲ ساعت</td><td className="paid">تسویه شده</td><td>۶۰٬۰۰۰</td></tr>
                  <tr><td>۶۵ ج ۵۶۷ ایران ۳۱</td><td>نگار رحیمی</td><td>۰۸:۵۰</td><td>۱ ساعت</td><td className="parked">در حال توقف</td><td>۳۰٬۰۰۰</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

export default Dashboard;