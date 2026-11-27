import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Payment.css';

function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let result = '';
  for (let i = 0; i < 5; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function Payment() {
  const [status, setStatus] = useState('form'); // 'form' | 'success' | 'failed'
  const [secondsLeft, setSecondsLeft] = useState(10 * 60);
  const [cardNumber, setCardNumber] = useState('');
  const [cvv2, setCvv2] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [captchaCode, setCaptchaCode] = useState(() => generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState('');
  const [pin2, setPin2] = useState('');
  const [otpMessage, setOtpMessage] = useState('');

  // تایمر معکوس ۱۰ دقیقه‌ای
  useEffect(() => {
    if (status !== 'form') return;
    if (secondsLeft <= 0) {
      setStatus('failed');
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft, status]);

  const formatTime = (totalSec) => {
    const mins = Math.floor(totalSec / 60).toString().padStart(2, '0');
    const secs = (totalSec % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  // فرمت خودکار شماره کارت (۴ رقم ۴ رقم)
  const handleCardChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
  };

  const handleRequestOtp = () => {
    setOtpMessage('رمز پویای آزمایشی ارسال شد (می‌توانید هر عددی وارد کنید).');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('success');
  };

  // صفحه پرداخت موفق
  if (status === 'success') {
    return (
      <main className="payment-page" dir="rtl">
        <div className="pay-bg" aria-hidden="true"></div>
        <section className="pay-glass pay-result">
          <div className="pay-result-icon success">✓</div>
          <h2>پرداخت با موفقیت انجام شد</h2>
          <p className="pay-muted">مبلغ ۲٬۰۰۰٬۰۰۰ تومان به حساب کیف پول شما اضافه شد.</p>
          <div className="pay-receipt">
            <div><span>پذیرنده</span><strong>پارکینگ پاراستن</strong></div>
            <div><span>شماره پیگیری</span><strong dir="ltr">PRK-948201</strong></div>
          </div>
          <Link to="/user-panel" className="pay-btn pay-btn-success pay-full">
            بازگشت به پنل کاربری
          </Link>
        </section>
      </main>
    );
  }

  // صفحه انصراف یا ناموفق
  if (status === 'failed') {
    return (
      <main className="payment-page" dir="rtl">
        <div className="pay-bg" aria-hidden="true"></div>
        <section className="pay-glass pay-result">
          <div className="pay-result-icon danger">✕</div>
          <h2>پرداخت ناموفق یا لغو شد</h2>
          <p className="pay-muted">تراکنش انجام نشد و مبلغی از حساب شما کسر نگردید.</p>
          <div className="pay-result-actions">
            <button
              type="button"
              className="pay-btn pay-btn-primary"
              onClick={() => {
                setSecondsLeft(10 * 60);
                setStatus('form');
              }}
            >
              تلاش مجدد
            </button>
            <Link to="/user-panel" className="pay-btn pay-btn-outline">
              بازگشت به پنل کاربری
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <div className="payment-page" dir="rtl">
      <div className="pay-bg" aria-hidden="true"></div>

      <div className="pay-container">
        {/* کادر هدر بالا (مطابق طرح تصویر) */}
        <header className="pay-glass pay-header-card">
          <div className="pay-header-brand">
            <div className="pay-sign">P</div>
            <h1>درگاه پرداخت اینترنتی پارکینگ پاراستن</h1>
          </div>
          <div className="pay-timer-pill">
            <span>زمان باقی‌مانده:</span>
            <strong dir="ltr">{formatTime(secondsLeft)}</strong>
          </div>
        </header>

        {/* بدنه دو ستونه: راست فرم کارت، چپ مشخصات پذیرنده */}
        <div className="pay-grid">
          {/* ستون راست: فرم اطلاعات کارت */}
          <section className="pay-glass pay-form-card">
            <div className="pay-section-head">
              <h2>اطلاعات کارت خود را وارد کنید</h2>
            </div>

            <form className="pay-form" onSubmit={handleSubmit} autoComplete="off">
              <div className="pay-field">
                <label htmlFor="cardNumber">شماره کارت</label>
                <input
                  id="cardNumber"
                  type="tel"
                  dir="ltr"
                  inputMode="numeric"
                  className="pay-input pay-mono"
                  placeholder="____ ____ ____ ____"
                  value={cardNumber}
                  onChange={handleCardChange}
                  maxLength="19"
                  required
                />
              </div>

              <div className="pay-field">
                <label htmlFor="cvv2">
                  شماره شناسایی دوم <small dir="ltr">(CVV2)</small>
                </label>
                <input
                  id="cvv2"
                  type="tel"
                  dir="ltr"
                  inputMode="numeric"
                  className="pay-input pay-mono"
                  placeholder="CVV2"
                  value={cvv2}
                  onChange={(e) => setCvv2(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  maxLength="4"
                  required
                />
              </div>

              <div className="pay-field">
                <label>تاریخ انقضا</label>
                <div className="pay-split-2">
                  <input
                    type="tel"
                    inputMode="numeric"
                    className="pay-input"
                    placeholder="ماه"
                    value={month}
                    onChange={(e) => setMonth(e.target.value.replace(/\D/g, '').slice(0, 2))}
                    maxLength="2"
                    required
                  />
                  <input
                    type="tel"
                    inputMode="numeric"
                    className="pay-input"
                    placeholder="سال"
                    value={year}
                    onChange={(e) => setYear(e.target.value.replace(/\D/g, '').slice(0, 2))}
                    maxLength="2"
                    required
                  />
                </div>
              </div>

              <div className="pay-field">
                <label htmlFor="captcha">کد امنیتی</label>
                <div className="pay-input-group">
                  <input
                    id="captcha"
                    type="text"
                    dir="ltr"
                    className="pay-input"
                    placeholder="کد امنیتی"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    maxLength="5"
                    required
                  />
                  <div className="pay-captcha-box" dir="ltr" title="برای تغییر کلیک کنید" onClick={() => setCaptchaCode(generateCaptcha())}>
                    <span>{captchaCode}</span>
                  </div>
                </div>
              </div>

              <div className="pay-field">
                <label htmlFor="pin2">رمز دوم</label>
                <div className="pay-input-group">
                  <input
                    id="pin2"
                    type="password"
                    dir="ltr"
                    inputMode="numeric"
                    className="pay-input pay-mono"
                    placeholder="رمز دوم"
                    value={pin2}
                    onChange={(e) => setPin2(e.target.value.replace(/\D/g, '').slice(0, 12))}
                    maxLength="12"
                    required
                  />
                  <button
                    type="button"
                    className="pay-btn pay-btn-primary pay-otp-btn"
                    onClick={handleRequestOtp}
                  >
                    درخواست رمز پویا
                  </button>
                </div>
                {otpMessage && <span className="pay-otp-msg">{otpMessage}</span>}
              </div>

              <div className="pay-submit-group">
                <button type="submit" className="pay-btn pay-btn-success pay-full">
                  پرداخت ۲٬۰۰۰٬۰۰۰ تومان
                </button>
                <button
                  type="button"
                  className="pay-btn pay-btn-danger pay-full"
                  onClick={() => setStatus('failed')}
                >
                  انصراف
                </button>
              </div>
            </form>
          </section>

          {/* ستون چپ: کارت مشخصات پذیرنده و مبلغ */}
          <aside className="pay-glass pay-merchant-card">
            <div className="pay-merchant-logo">
              <div className="pay-logo-badge">
                <span className="pay-logo-p">P</span>
                <span>پارکینگ پاراستن</span>
              </div>
            </div>

            <div className="pay-merchant-list">
              <div className="pay-merchant-item">
                <span className="item-label">پذیرنده</span>
                <strong className="item-value">سامانه مدیریت پارکینگ پاراستن</strong>
              </div>

              <div className="pay-merchant-item highlight">
                <span className="item-label">مبلغ قابل پرداخت</span>
                <strong className="item-value price">۲٬۰۰۰٬۰۰۰ تومان</strong>
              </div>

              <div className="pay-divider"></div>

              <div className="pay-merchant-item">
                <span className="item-label">پرداخت‌یار</span>
                <strong className="item-value">درگاه آزمایشی پاراستن</strong>
              </div>

              <div className="pay-merchant-item">
                <span className="item-label">شماره پذیرنده / ترمینال</span>
                <strong className="item-value" dir="ltr">14729305 / 13637249</strong>
              </div>

              <div className="pay-merchant-item">
                <span className="item-label">سایت پذیرنده</span>
                <strong className="item-value" dir="ltr">parasten-parking.ir</strong>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Payment;