import './AdminPanel.css';

function AdminPanel() {
  return (
    <div className="admin-page" dir="rtl">
      {/* نوار بالا */}
      <header className="topbar">
        <div className="brand">
          <span className="sign">P</span>
          <span className="brand-name">پارکینگ پاراستن</span>
        </div>

        <nav className="nav">
          <a href="/dashboard">داشبورد</a>
          <a href="/admin" className="active">ترددها</a>
          <a href="/user-panel">پروفایل کاربری</a>
          <a href="/payment">گزارش‌های مالی</a>
          <a href="#">پشتیبانی</a>
        </nav>

        <div className="actions">
          <button type="button" className="icon-btn" aria-label="جستجو">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
          </button>
          <button type="button" className="icon-btn" aria-label="اعلان‌ها">
            <svg viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" /></svg>
          </button>
          <span className="avatar" aria-label="پروفایل مدیر">م</span>
        </div>
      </header>

      {/* سربرگ خوش‌آمد و آمار */}
      <section className="hero">
        <p className="welcome">خوش آمدید، محمدعلی فتاح‌پور</p>
        <h1>پنل مدیریت پارکینگ</h1>

        <div className="stats">
          <div className="stat">
            <p className="stat-label">جمع درآمدها <span className="chip">امروز</span></p>
            <p className="stat-value">۴۸٬۵۰۰٬۰۰۰ <small>ریال</small></p>
          </div>
          <div className="stat">
            <p className="stat-label">جمع هزینه‌ها</p>
            <p className="stat-value">۱۲٬۲۰۰٬۰۰۰ <small>ریال</small></p>
          </div>
          <div className="stat">
            <p className="stat-label">سود خالص</p>
            <p className="stat-value">۳۶٬۳۰۰٬۰۰۰ <small>ریال</small></p>
          </div>
          <div className="stat">
            <p className="stat-label">اپراتورهای حاضر</p>
            <p className="stat-value">۲ از ۳</p>
          </div>
        </div>
      </section>

      {/* بخش محتوا */}
      <main className="content">
        {/* شیفت اپراتورها */}
        <section>
          <h2>ساعت کاری و حضور و غیاب اپراتورها</h2>
          <div className="operators">
            <div className="operator">
              <p className="op-name">حسین کرمی</p>
              <p className="op-time">۰۸:۰۰ - ۱۶:۰۰</p>
              <span className="badge present">حاضر</span>
            </div>
            <div className="operator">
              <p className="op-name">سالار یوسفی</p>
              <p className="op-time">۱۶:۰۰ - ۲۴:۰۰</p>
              <span className="badge present">حاضر</span>
            </div>
            <div className="operator">
              <p className="op-name">امیررضا علوی</p>
              <p className="op-time">۰۰:۰۰ - ۰۸:۰۰</p>
              <span className="badge absent">غایب</span>
            </div>
          </div>
        </section>

        {/* جدول ترددها */}
        <section>
          <h2>تردد همه خودروها</h2>

          <div className="toolbar">
            <div className="search">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
              <input type="search" placeholder="جستجو" aria-label="جستجو در ترددها" />
            </div>
            <div className="toolbar-btns">
              <button type="button" className="btn-ghost">فیلتر</button>
              <button type="button" className="btn-ghost">مرتب‌سازی</button>
              <button type="button" className="btn-primary">+ ثبت تردد</button>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>وضعیت</th>
                  <th>پلاک خودرو</th>
                  <th>نام راننده</th>
                  <th>موقعیت پارک</th>
                  <th>نوع تردد</th>
                  <th>زمان ورود/خروج</th>
                  <th>هزینه (ریال)</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="badge present">در حال توقف</span></td>
                  <td>
                    <span className="plate" dir="ltr">
                      <span className="plate-flag"></span>
                      <b>۸۹</b><b>ب</b><b>۴۳۲</b>
                      <span className="plate-region"><small>ایران</small>۱۱</span>
                    </span>
                  </td>
                  <td>نام ایرانی</td>
                  <td className="en">P15</td>
                  <td>روزانه</td>
                  <td>۱۴:۳۰ - ۱۴۰۵/۰۸/۲۸</td>
                  <td className="en">200,000</td>
                  <td className="ops">
                    <button type="button" className="op-edit" aria-label="ویرایش">
                      <svg viewBox="0 0 24 24"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /></svg>
                    </button>
                    <button type="button" className="op-del" aria-label="حذف">
                      <svg viewBox="0 0 24 24"><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /></svg>
                    </button>
                  </td>
                </tr>
                <tr>
                  <td><span className="badge settled">تسویه شده</span></td>
                  <td>
                    <span className="plate" dir="ltr">
                      <span className="plate-flag"></span>
                      <b>۸۹</b><b>ب</b><b>۴۳۲</b>
                      <span className="plate-region"><small>ایران</small>۱۱</span>
                    </span>
                  </td>
                  <td>نام یوسفی</td>
                  <td className="en">P04</td>
                  <td>روزانه</td>
                  <td>۱۴:۳۰ - ۱۴۰۵/۰۸/۲۸</td>
                  <td className="en">100,000</td>
                  <td className="ops">
                    <button type="button" className="op-edit" aria-label="ویرایش">
                      <svg viewBox="0 0 24 24"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /></svg>
                    </button>
                    <button type="button" className="op-del" aria-label="حذف">
                      <svg viewBox="0 0 24 24"><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /></svg>
                    </button>
                  </td>
                </tr>
                <tr>
                  <td><span className="badge done">تسویه شده</span></td>
                  <td>
                    <span className="plate" dir="ltr">
                      <span className="plate-flag"></span>
                      <b>۸۹</b><b>ب</b><b>۴۳۲</b>
                      <span className="plate-region"><small>ایران</small>۱۱</span>
                    </span>
                  </td>
                  <td>نام ایرانی</td>
                  <td className="en">P21</td>
                  <td>اشتراکی</td>
                  <td>۱۴:۳۰ - ۱۴۰۵/۰۸/۲۸</td>
                  <td className="en">30,000</td>
                  <td className="ops">
                    <button type="button" className="op-edit" aria-label="ویرایش">
                      <svg viewBox="0 0 24 24"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /></svg>
                    </button>
                    <button type="button" className="op-del" aria-label="حذف">
                      <svg viewBox="0 0 24 24"><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /></svg>
                    </button>
                  </td>
                </tr>
                <tr>
                  <td><span className="badge done">تسویه شده</span></td>
                  <td>
                    <span className="plate" dir="ltr">
                      <span className="plate-flag"></span>
                      <b>۸۹</b><b>ب</b><b>۴۳۲</b>
                      <span className="plate-region"><small>ایران</small>۱۱</span>
                    </span>
                  </td>
                  <td>نام یوسفی</td>
                  <td className="en">P21</td>
                  <td>اشتراکی</td>
                  <td>۱۴:۳۰ - ۱۴۰۵/۰۸/۲۸</td>
                  <td className="en">30,000</td>
                  <td className="ops">
                    <button type="button" className="op-edit" aria-label="ویرایش">
                      <svg viewBox="0 0 24 24"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /></svg>
                    </button>
                    <button type="button" className="op-del" aria-label="حذف">
                      <svg viewBox="0 0 24 24"><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /></svg>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminPanel;