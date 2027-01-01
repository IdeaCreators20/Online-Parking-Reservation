# پاراستن (Parastn)
سامانه رزرو آنلاین جایگاه پارکینگ — پروژه درس مهندسی نرم‌افزار

## معماری و فناوری‌ها
- Frontend: React + JavaScript (JSX) + Vite
- Backend: Node.js + Express.js
- Database: MySQL
- ارتباط: REST API
- معماری داخلی بک‌اند: `Controller → Service → Model`

فرانت‌اند مستقیماً به MySQL متصل نیست. تمام عملیات داده از API بک‌اند عبور می‌کند.

## ساختار پروژه
```text
<<<<<<< HEAD
Parking-Reservation/
│
├── Database/
│   ├── parking_database.sql
│   ├── ERD.png
│   └── Database-Documentation.md
│
│
├── Application/
│   ├── public/...
│   ├── src/...
│   └── ...
│
└── README.md
=======
Parastn/
├── application/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── pages/
│   │   │   ├── services/       # auth.js, parking.js, api.js
│   │   │   ├── App.jsx
│   │   │   └── main.jsx
│   │   ├── .env.example
│   │   └── package.json
│   └── backend/
│       ├── src/
│       │   ├── config/
│       │   ├── models/
│       │   ├── services/
│       │   ├── controllers/
│       │   ├── routes/
│       │   ├── middleware/
│       │   ├── scripts/
│       │   └── server.js
│       ├── .env.example
│       └── package.json
└── Database/
    ├── parking_reservation.sql
    └── Database-Documentation.md
>>>>>>> 17fca19 (09 - Update project structure and backend)
```

## پیش‌نیازها
- Node.js نسخه 20 یا بالاتر
- MySQL 8 یا بالاتر
- npm

<<<<<<< HEAD
- **Database:** شامل فایل SQL، نمودار ارتباط جداول (ERD) و مستندات طراحی دیتابیس است.
- **Application:** کدهای مربوط به سامانه در این قسمت قرار می‌گیرند.
=======
## ۱. راه‌اندازی دیتابیس
1. MySQL Server را اجرا کنید.
2. فایل `Database/parking_reservation.sql` را در MySQL Workbench باز و اجرا کنید.
3. این اسکریپت دیتابیس `parastn`، جدول‌ها، ۵۰ جایگاه و یک تعرفه نمونه می‌سازد.
>>>>>>> 17fca19 (09 - Update project structure and backend)

**هشدار:** اسکریپت جدول‌های هم‌نام را حذف و دوباره ایجاد می‌کند. پیش از اجرا روی دیتابیس دارای اطلاعات، پشتیبان بگیرید.

## ۲. راه‌اندازی بک‌اند
```bash
cd application/backend
cp .env.example .env
```
فایل `.env` را باز کنید و اطلاعات اتصال MySQL و یک `JWT_SECRET` طولانی و تصادفی قرار دهید.

سپس:
```bash
npm install
npm run create-admin
npm run dev
```
سرور به‌صورت پیش‌فرض روی `http://localhost:5000` اجرا می‌شود.

### حساب مدیر اولیه
دستور `npm run create-admin` این حساب را می‌سازد:
- Username: `admin`
- Password: `Admin@12345`

برای تغییر مشخصات مدیر می‌توانید آرگومان‌ها را به دستور بدهید:
```bash
npm run create-admin -- "نام مدیر" "09123456789" "admin" "YourStrongPassword"
```
پس از اولین ورود، رمز پیش‌فرض را تغییر دهید. برای تحویل نهایی، رمز قوی و اختصاصی تنظیم کنید.

## ۳. راه‌اندازی فرانت‌اند
در ترمینال جدید:
```bash
cd application/frontend
cp .env.example .env
npm install
npm run dev
```
فرانت‌اند به‌صورت پیش‌فرض روی `http://localhost:5173` اجرا می‌شود.

## امکانات پیاده‌سازی‌شده
### مشتری
- ثبت‌نام و ورود با رمز عبور هش‌شده و توکن JWT
- ثبت و حذف خودرو
- مشاهده وضعیت جایگاه‌ها
- رزرو جایگاه آزاد و پرداخت اولیه از کیف پول یا درگاه آزمایشی
- مشاهده و لغو رزرو
- مشاهده موجودی و تراکنش‌های کیف پول
- شارژ کیف پول و مشاهده پرداخت‌ها از API

### مدیر
- ورود با نقش ADMIN
- مشاهده و مدیریت وضعیت جایگاه‌ها
- مشاهده رزروها
- ثبت ورود و خروج خودرو
- محاسبه هزینه نهایی و تسویه از کیف پول یا درگاه آزمایشی
- مدیریت تعرفه‌ها
- مشاهده گزارش تردد

## APIهای اصلی
| Method | Endpoint | دسترسی | توضیح |
|---|---|---|---|
| POST | `/api/auth/register` | عمومی | ثبت‌نام |
| POST | `/api/auth/login` | عمومی | ورود |
| GET | `/api/auth/me` | کاربر واردشده | اطلاعات حساب |
| GET | `/api/parking/spaces` | کاربر واردشده | همه جایگاه‌ها |
| GET | `/api/parking/spaces/available` | کاربر واردشده | جایگاه‌های آزاد |
| PATCH | `/api/parking/spaces/:id` | مدیر | تغییر وضعیت مجاز جایگاه |
| GET/POST | `/api/vehicles` | کاربر واردشده | فهرست و ثبت خودرو |
| DELETE | `/api/vehicles/:id` | مالک خودرو | حذف خودرو |
| GET/POST | `/api/reservations` | کاربر واردشده | فهرست و ایجاد رزرو |
| PATCH | `/api/reservations/:id/cancel` | مالک رزرو | لغو رزرو |
| PATCH | `/api/reservations/:id/entry` | مدیر | ثبت ورود |
| PATCH | `/api/reservations/:id/exit` | مدیر | ثبت خروج و تسویه |
| GET | `/api/wallet` | کاربر واردشده | موجودی کیف پول |
| POST | `/api/wallet/deposit` | کاربر واردشده | ایجاد درخواست شارژ |
| GET | `/api/wallet/transactions` | کاربر واردشده | تاریخچه کیف پول |
| GET | `/api/payments` | کاربر واردشده | تاریخچه پرداخت |
| POST | `/api/payments/:id/verify` | مالک پرداخت یا مدیر | تأیید پرداخت |
| GET/POST | `/api/parking/tariffs` | کاربر واردشده / مدیر | مشاهده و ثبت تعرفه |
| GET | `/api/parking/traffic` | مدیر | گزارش تردد |

برای درخواست‌های محافظت‌شده، هدر زیر لازم است:
`Authorization: Bearer <JWT_TOKEN>`

## وضعیت پرداخت
در نسخه فعلی `PAYMENT_GATEWAY_MODE=mock` است؛ بنابراین تأیید درگاه صرفاً شبیه‌سازی آموزشی است و هیچ تراکنش بانکی واقعی انجام نمی‌شود. برای استفاده واقعی باید درگاه منتخب، کلیدهای پذیرنده، ساخت درخواست پرداخت، انتقال کاربر به درگاه و callback/verify سمت سرور پیاده‌سازی شود. اطلاعات کارت بانکی نباید در این پروژه ذخیره یا دریافت شود.

## نکته‌های تجاری
- مهلت مراجعه پس از پرداخت موفق: ۶۰ دقیقه
- مهلت پرداخت آزمایشی رزرو: ۱۵ دقیقه
- محاسبه هزینه از زمان تأیید رزرو (`reserved_at`) تا خروج واقعی (`actual_exit`) است.
- هر ساعت ناقص، یک ساعت کامل محاسبه می‌شود.
- مبالغ نمونه تعرفه در SQL بر حسب ریال هستند.

## امنیت و محدودیت‌ها
- رمز عبور با bcrypt هش می‌شود.
- دسترسی API با JWT و کنترل نقش محافظت می‌شود.
- تراکنش‌های مالی و رزروهای حساس با تراکنش MySQL انجام می‌شوند.
- برای جلوگیری از رزرو هم‌زمان یک جایگاه، قید یکتایی روی رزرو فعال در دیتابیس وجود دارد.
- این نسخه برای محیط آموزشی و توسعه محلی آماده شده است؛ پیش از انتشار عمومی باید HTTPS، rate limiting، سیاست‌های دقیق بازپرداخت، درگاه واقعی و تست امنیتی اضافه شوند.
