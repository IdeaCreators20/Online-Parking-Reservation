import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './UserPanel.css';

function UserPanel() {
  const [showFinancial, setShowFinancial] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('parking_user');
    navigate('/');
  };

  return (
    <div className="userpanel-page" dir="rtl">
      <div className="up-bg" aria-hidden="true"></div>

      <header className="up-topbar">
        <div className="up-topbar-inner">
          <div className="up-brand">
            <div className="up-sign">P</div>
            <div className="up-brand-text">
              <span className="up-brand-title">پنل کاربری</span>
              <span className="up-brand-sub">پارکینگ پاراستن</span>
            </div>
          </div>

          <button type="button" onClick={handleLogout} className="up-btn-outline">
            خروج
          </button>
        </div>
      </header>

      <div className="up-layout">
        {/* سایدبار سمت راست */}
        <aside className="up-glass up-sidebar">
          <p className="up-user-name">محمدعلی فتاح‌پور</p>
          <p className="up-user-role">گروه ایده نگاران</p>

          {/* باکس کیف پول */}
          <div className="up-wallet-box">
            <span className="up-wallet-label">موجودی کیف پول</span>
            <span className="up-wallet-amount">۱٬۵۰۰٬۰۰۰ ریال</span>
          </div>

          <div className="up-hours">ساعت کاری: ۲۴ ساعته</div>

          <nav className="up-menu">
            <Link to="/">داشبورد</Link>
            <Link to="/user-panel" className="active">پروفایل من</Link>
            <a href="#">رزرو جای پارک جدید</a>
            <a href="#">تاریخچه ترددها</a>

            {/* منوی بازشوی گزارشات مالی */}
            <button
              type="button"
              className={`up-dropdown-btn ${showFinancial ? 'open' : ''}`}
              onClick={() => setShowFinancial(!showFinancial)}
            >
              <span>گزارشات مالی</span>
              <span className="up-arrow">▾</span>
            </button>

            {showFinancial && (
              <div className="up-submenu">
                <Link to="/payment">افزایش مقدار کیف پول</Link>
                <a href="#">گردش مالی</a>
              </div>
            )}

            <a href="#">پشتیبانی و ثبت تیکت</a>
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className="up-btn-outline up-full up-logout"
          >
            خروج از حساب
          </button>
        </aside>

        <main className="up-content">
          <div className="up-cards">
            {/* کارت رزرو فعال */}
            <section className="up-glass up-card">
              <h2>رزرو فعال شما</h2>

              <div className="up-reserve-box">
                <span className="up-badge">P15 - رزرو شده</span>
                <div className="up-reserve-info">
                  <p>تاریخ شروع: <strong>۱۴۰۵/۰۸/۲۸</strong></p>
                  <p>ساعت ورود: <strong>۲۰:۲۴</strong></p>
                </div>
                <div className="up-btn-row">
                  <button type="button" className="up-btn-soft">لغو رزرو</button>
                  <button type="button" className="up-btn-outline">تمدید رزرو</button>
                </div>
              </div>

              <div className="up-qr-row">
                <div className="up-qr-box">
                  <svg
                    className="up-qr"
                    width="88"
                    height="88"
                    viewBox="0 0 21 21"
                    aria-label="بارکد ورود"
                  >
                    <rect width="21" height="21" fill="#fff" />
                    <path
                      fill="#111"
                      d="M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM14 0h7v7h-7zm1 1v5h5V1zm1 1h3v3h-3zM0 14h7v7H0zm1 1v5h5v-5zm1 1h3v3H2zM8 0h1v2H8zm2 1h2v1h-2zm-2 3h3v1H8zm4 1h1v3h-1zM8 7h1v2H8zm2 1h2v2h-2zM0 8h2v1H0zm3 1h3v1H3zm11 -1h2v1h-2zm3 1h3v1h-3zM8 11h2v1H8zm3 1h3v2h-3zm4 -1h2v2h-2zm3 2h3v1h-3zM8 15h2v2H8zm3 1h1v3h-1zm2 2h3v1h-3zm4 -3h2v2h-2zm1 4h3v2h-3zM9 19h1v2H9z"
                    />
                  </svg>
                </div>
                <div className="up-qr-text">
                  <strong>بارکد ورود به پارکینگ</strong>
                  <p className="up-muted">هنگام ورود، این QR Code را مقابل اسکنر گیت قرار دهید.</p>
                </div>
              </div>
            </section>

            {/* کارت خودروهای من */}
            <section className="up-glass up-card">
              <h2>اطلاعات خودروهای من</h2>

              <form className="up-plate-form" onSubmit={(e) => e.preventDefault()}>
                <label className="up-label">پلاک خودروی خود را وارد کنید</label>

                <div className="up-plate" dir="ltr">
                  <div className="up-plate-flag">
                    <span className="up-flag"></span>
                    <small>I.R.<br />IRAN</small>
                  </div>

                  <input
                    className="up-p2"
                    type="text"
                    inputMode="numeric"
                    maxLength="2"
                    pattern="[0-9۰-۹]{2}"
                    placeholder="۱۱"
                    aria-label="دو رقم اول"
                    required
                  />

                  <select className="up-pl" aria-label="حرف پلاک" required>
                    <option value="">حرف</option>
                    <option>الف</option><option>ب</option><option>پ</option><option>ت</option>
                    <option>ث</option><option>ج</option><option>د</option><option>ز</option>
                    <option>س</option><option>ص</option><option>ط</option><option>ع</option>
                    <option>ق</option><option>ل</option><option>م</option><option>ن</option>
                    <option>و</option><option>هـ</option><option>ی</option><option>ژ</option>
                  </select>

                  <input
                    className="up-p3"
                    type="text"
                    inputMode="numeric"
                    maxLength="3"
                    pattern="[0-9۰-۹]{3}"
                    placeholder="۴۳۲"
                    aria-label="سه رقم وسط"
                    required
                  />

                  <div className="up-plate-region">
                    <small>ایران</small>
                    <input
                      className="up-p2"
                      type="text"
                      inputMode="numeric"
                      maxLength="2"
                      pattern="[0-9۰-۹]{2}"
                      placeholder="۸۹"
                      aria-label="کد شهر"
                      required
                    />
                  </div>
                </div>

                <input
                  className="up-field"
                  type="text"
                  placeholder="مدل و رنگ خودرو (مثلاً پژو ۲۰۶ خاکستری)"
                  aria-label="مدل و رنگ خودرو"
                />

                <button type="submit" className="up-btn-primary up-full">
                  + افزودن خودرو جدید
                </button>
              </form>
            </section>
          </div>

          {/* جدول تاریخچه */}
          <section className="up-glass up-card">
            <h2>تاریخچه تراکنش‌ها و ترددها</h2>
            <div className="up-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>تاریخ</th>
                    <th>جای پارک</th>
                    <th>مدت زمان</th>
                    <th>هزینه (ریال)</th>
                    <th>وضعیت پرداخت</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>۱۴۰۵/۰۸/۲۴</td>
                    <td className="up-en">P15</td>
                    <td>۲ ساعت</td>
                    <td>۳۰۰٬۰۰۰ ریال</td>
                    <td><span className="up-paid">پرداخت شده</span></td>
                  </tr>
                  <tr>
                    <td>۱۴۰۵/۰۸/۲۴</td>
                    <td className="up-en">P15</td>
                    <td>۲ ساعت</td>
                    <td>۳۰۰٬۰۰۰ ریال</td>
                    <td><span className="up-paid">پرداخت شده</span></td>
                  </tr>
                  <tr>
                    <td>۱۴۰۵/۰۸/۳۰</td>
                    <td className="up-en">P15</td>
                    <td>۸ ساعت و ۳۰ دقیقه</td>
                    <td>۴۰۰٬۰۰۰ ریال</td>
                    <td><span className="up-paid">پرداخت شده</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default UserPanel;