# Database Documentation
## Online Parking Reservation System

---

## 1. Introduction

این مستند شامل توضیحات ساختار پایگاه داده سامانه رزرواسیون آنلاین پارکینگ است.

هدف این سامانه فراهم کردن امکان مشاهده جایگاه‌های پارکینگ، رزرو آنلاین، پرداخت هزینه، مدیریت ورود و خروج خودروها و استفاده از کیف پول الکترونیکی است.

### Database Information

| مشخصه | مقدار |
|---|---|
| Database Name | `parking_reservation` |
| DBMS | MySQL |
| Database Engine | InnoDB |
| Character Set | utf8mb4 |
| Number of Tables | 8 |

---

## 2. Database Tables

پایگاه داده شامل ۸ جدول اصلی است:

| No. | Table Name | Description |
|---|---|---|
| 1 | `customers` | نگهداری اطلاعات مشتریان |
| 2 | `admins` | نگهداری اطلاعات مدیران و کارمندان |
| 3 | `parking_spaces` | نگهداری اطلاعات جایگاه‌های پارکینگ |
| 4 | `tariffs` | مدیریت تعرفه‌های پارکینگ |
| 5 | `reservations` | ثبت و مدیریت رزروها |
| 6 | `payments` | ثبت پرداخت‌ها و شارژ کیف پول |
| 7 | `wallets` | نگهداری موجودی کیف پول مشتریان |
| 8 | `wallet_transactions` | ثبت تاریخچه تراکنش‌های کیف پول |

---

## 3. Table Structure

### 3.1. Customers

**Table Name:** `customers`

این جدول اطلاعات مشتریانی را نگهداری می‌کند که در سامانه ثبت‌نام کرده‌اند.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `customer_id` | INT | PK, AUTO_INCREMENT | شناسه مشتری |
| `full_name` | VARCHAR(100) | NOT NULL | نام و نام خانوادگی |
| `email` | VARCHAR(150) | UNIQUE, NOT NULL | ایمیل مشتری |
| `password_hash` | VARCHAR(255) | NOT NULL | رمز عبور هش‌شده |
| `phone` | VARCHAR(20) | NULL | شماره تلفن |
| `is_active` | BOOLEAN | DEFAULT TRUE | وضعیت فعال بودن حساب |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | زمان ثبت‌نام |

**Relationships:**
- هر مشتری می‌تواند چندین رزرو داشته باشد.
- هر مشتری دقیقاً یک کیف پول دارد.

---

### 3.2. Admins

**Table Name:** `admins`

این جدول اطلاعات مدیران و کارمندان پارکینگ را نگهداری می‌کند.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `admin_id` | INT | PK, AUTO_INCREMENT | شناسه مدیر یا کارمند |
| `full_name` | VARCHAR(100) | NOT NULL | نام و نام خانوادگی |
| `email` | VARCHAR(150) | UNIQUE, NOT NULL | ایمیل |
| `password_hash` | VARCHAR(255) | NOT NULL | رمز عبور هش‌شده |
| `phone` | VARCHAR(20) | NULL | شماره تلفن |
| `role` | ENUM | NOT NULL, DEFAULT STAFF | سطح دسترسی |
| `is_active` | BOOLEAN | DEFAULT TRUE | وضعیت حساب |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | زمان ایجاد حساب |

**Role Values:**

| Role | Description |
|---|---|
| `SUPER_ADMIN` | مدیر اصلی سامانه |
| `MANAGER` | مدیر پارکینگ |
| `STAFF` | کارمند پارکینگ |

**Relationships:**
- هر مدیر یا کارمند می‌تواند ورود چند خودرو را ثبت کند.
- هر مدیر یا کارمند می‌تواند خروج چند خودرو را ثبت کند.

این ارتباط‌ها از طریق ستون‌های `entry_by_admin_id` و `exit_by_admin_id` در جدول `reservations` برقرار می‌شوند.

---

### 3.3. Parking Spaces

**Table Name:** `parking_spaces`

این جدول اطلاعات جایگاه‌های پارکینگ و وضعیت آن‌ها را نگهداری می‌کند.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `space_id` | INT | PK, AUTO_INCREMENT | شناسه جایگاه |
| `space_code` | VARCHAR(20) | UNIQUE, NOT NULL | کد اختصاصی جایگاه |
| `location` | VARCHAR(100) | NULL | موقعیت جایگاه |
| `status` | ENUM | DEFAULT AVAILABLE | وضعیت جایگاه |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | زمان ایجاد |

**Status Values:**

| Status | Description |
|---|---|
| `AVAILABLE` | جایگاه آزاد |
| `RESERVED` | جایگاه رزرو شده |
| `OCCUPIED` | جایگاه اشغال شده |
| `OUT_OF_SERVICE` | جایگاه خارج از سرویس |

**Relationships:**
- هر جایگاه می‌تواند در طول زمان چند رزرو داشته باشد.
- در هر لحظه فقط یک رزرو فعال می‌تواند برای یک جایگاه وجود داشته باشد.

---

### 3.4. Tariffs

**Table Name:** `tariffs`

این جدول تعرفه‌های پارکینگ را نگهداری می‌کند.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `tariff_id` | INT | PK, AUTO_INCREMENT | شناسه تعرفه |
| `first_hour_price` | DECIMAL(12,2) | NOT NULL | هزینه ساعت اول |
| `additional_hour_price` | DECIMAL(12,2) | NOT NULL | هزینه هر ساعت اضافه |
| `effective_from` | DATETIME | NOT NULL | زمان شروع اعتبار تعرفه |
| `effective_until` | DATETIME | NULL | زمان پایان اعتبار تعرفه |
| `is_active` | BOOLEAN | DEFAULT TRUE | وضعیت فعال بودن تعرفه |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | زمان ایجاد تعرفه |

**Relationships:**
- هر تعرفه می‌تواند به چندین رزرو مرتبط باشد.
- هر رزرو به یک تعرفه مشخص متصل است.

**Important Note:**

قیمت‌های تعرفه در زمان رزرو، در جدول `reservations` نیز ذخیره می‌شوند. این کار باعث می‌شود تغییر تعرفه‌های آینده روی رزروهای قبلی تأثیر نگذارد.

---

### 3.5. Reservations

**Table Name:** `reservations`

این جدول اطلاعات رزرو جایگاه‌ها، زمان ورود و خروج خودرو و هزینه نهایی را نگهداری می‌کند.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `reservation_id` | INT | PK, AUTO_INCREMENT | شناسه رزرو |
| `customer_id` | INT | FK, NOT NULL | شناسه مشتری |
| `space_id` | INT | FK, NOT NULL | شناسه جایگاه |
| `tariff_id` | INT | FK, NOT NULL | شناسه تعرفه |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | زمان ایجاد رزرو |
| `reserved_at` | DATETIME | NULL | زمان تأیید رزرو و پرداخت اولیه |
| `expires_at` | DATETIME | NULL | زمان پایان مهلت مراجعه |
| `actual_entry` | DATETIME | NULL | زمان ورود واقعی خودرو |
| `actual_exit` | DATETIME | NULL | زمان خروج واقعی خودرو |
| `entry_by_admin_id` | INT | FK, NULL | کارمند ثبت‌کننده ورود |
| `exit_by_admin_id` | INT | FK, NULL | کارمند ثبت‌کننده خروج |
| `first_hour_price` | DECIMAL(12,2) | NOT NULL | قیمت ساعت اول در زمان رزرو |
| `additional_hour_price` | DECIMAL(12,2) | NOT NULL | قیمت ساعت اضافه در زمان رزرو |
| `final_cost` | DECIMAL(12,2) | NULL | هزینه نهایی پارکینگ |
| `status` | ENUM | DEFAULT PENDING_PAYMENT | وضعیت رزرو |
| `updated_at` | DATETIME | AUTO UPDATE | زمان آخرین تغییر |

**Status Values:**

| Status | Description |
|---|---|
| `PENDING_PAYMENT` | در انتظار پرداخت اولیه |
| `RESERVED` | رزرو تأیید شده و در انتظار مراجعه |
| `OCCUPIED` | خودرو وارد پارکینگ شده است |
| `EXPIRED` | مهلت مراجعه به پایان رسیده است |
| `COMPLETED` | رزرو پایان یافته و تسویه شده است |
| `CANCELLED` | رزرو لغو شده است |

**Relationships:**
- هر رزرو متعلق به یک مشتری است.
- هر رزرو مربوط به یک جایگاه است.
- هر رزرو به یک تعرفه متصل است.
- ورود و خروج خودرو می‌تواند توسط مدیر یا کارمند ثبت شود.
- هر رزرو می‌تواند چند پرداخت داشته باشد.

**Important Business Rules:**

1. مشتری پس از انتخاب جایگاه، باید هزینه ساعت اول را پرداخت کند.
2. پس از تأیید پرداخت، زمان `reserved_at` ثبت می‌شود.
3. زمان `expires_at` یک ساعت پس از `reserved_at` تعیین می‌شود.
4. اگر مشتری در مهلت تعیین‌شده مراجعه نکند، رزرو منقضی می‌شود.
5. در صورت مراجعه مشتری، زمان ورود واقعی در `actual_entry` ثبت می‌شود.
6. زمان خروج واقعی در `actual_exit` ثبت می‌شود.
7. هزینه نهایی از زمان `reserved_at` تا `actual_exit` محاسبه می‌شود.
8. قیمت ساعت اول و ساعت اضافه از مقادیر ذخیره‌شده در خود رزرو استفاده می‌کنند، نه تعرفه فعلی.
9. جایگاه پس از خروج خودرو و تسویه موفق آزاد می‌شود.

**Cost Calculation Example:**

فرض کنید:

- هزینه ساعت اول: 50,000 تومان
- هزینه هر ساعت اضافه: 30,000 تومان
- زمان رزرو: 10:00
- زمان خروج: 12:30

با فرض گرد کردن هر ساعت ناقص به یک ساعت کامل:

- مدت محاسبه: 3 ساعت
- هزینه نهایی: 110,000 تومان
- پرداخت اولیه: 50,000 تومان
- مبلغ باقی‌مانده: 60,000 تومان

نکته: زمان ورود واقعی برای ثبت سوابق و مدیریت پارکینگ استفاده می‌شود و مبنای محاسبه هزینه نیست.

---

### 3.6. Payments

**Table Name:** `payments`

این جدول تمام پرداخت‌های سامانه را نگهداری می‌کند؛ از جمله پرداخت اولیه رزرو، تسویه نهایی و شارژ کیف پول.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `payment_id` | INT | PK, AUTO_INCREMENT | شناسه پرداخت |
| `reservation_id` | INT | FK, NULL | شناسه رزرو |
| `amount` | DECIMAL(12,2) | NOT NULL | مبلغ پرداخت |
| `payment_type` | ENUM | NOT NULL | نوع پرداخت |
| `payment_method` | ENUM | DEFAULT GATEWAY | روش پرداخت |
| `payment_status` | ENUM | DEFAULT PENDING | وضعیت پرداخت |
| `gateway_reference` | VARCHAR(255) | UNIQUE, NULL | شناسه پیگیری درگاه |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | زمان ایجاد پرداخت |
| `paid_at` | DATETIME | NULL | زمان پرداخت موفق |

**Payment Type Values:**

| Type | Description |
|---|---|
| `INITIAL` | پرداخت اولیه رزرو |
| `FINAL` | پرداخت مبلغ باقی‌مانده رزرو |
| `TOPUP` | شارژ کیف پول |

**Payment Method Values:**

| Method | Description |
|---|---|
| `GATEWAY` | پرداخت از طریق درگاه بانکی |
| `WALLET` | پرداخت از طریق کیف پول |

**Payment Status Values:**

| Status | Description |
|---|---|
| `PENDING` | در انتظار پرداخت |
| `SUCCESS` | پرداخت موفق |
| `FAILED` | پرداخت ناموفق |
| `CANCELLED` | پرداخت لغو شده |

**Important Rules:**

- پرداخت‌های `INITIAL` و `FINAL` باید به یک رزرو متصل باشند.
- پرداخت‌های `TOPUP` به رزرو خاصی متصل نیستند و مقدار `reservation_id` آن‌ها NULL است.
- شارژ کیف پول فقط از طریق درگاه بانکی انجام می‌شود.
- پرداخت از کیف پول نیازی به شناسه پیگیری درگاه ندارد.
- شناسه پیگیری درگاه در `gateway_reference` ذخیره می‌شود.

---

### 3.7. Wallets

**Table Name:** `wallets`

این جدول کیف پول مشتریان و موجودی فعلی آن‌ها را نگهداری می‌کند.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `wallet_id` | INT | PK, AUTO_INCREMENT | شناسه کیف پول |
| `customer_id` | INT | FK, UNIQUE, NOT NULL | شناسه صاحب کیف پول |
| `balance` | DECIMAL(12,2) | DEFAULT 0 | موجودی فعلی |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | زمان ایجاد کیف پول |
| `updated_at` | DATETIME | AUTO UPDATE | زمان آخرین تغییر |

**Relationships:**
- هر مشتری فقط یک کیف پول دارد.
- هر کیف پول متعلق به یک مشتری است.
- هر کیف پول می‌تواند چند تراکنش داشته باشد.

**Important Rules:**

1. هنگام ثبت‌نام مشتری، کیف پول او به‌صورت خودکار ایجاد می‌شود.
2. موجودی اولیه کیف پول صفر است.
3. موجودی کیف پول نباید منفی شود.
4. افزایش و کاهش موجودی باید از طریق عملیات معتبر سامانه انجام شود.

---

### 3.8. Wallet Transactions

**Table Name:** `wallet_transactions`

این جدول تاریخچه تمام تراکنش‌های کیف پول را نگهداری می‌کند.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `transaction_id` | INT | PK, AUTO_INCREMENT | شناسه تراکنش |
| `wallet_id` | INT | FK, NOT NULL | شناسه کیف پول |
| `payment_id` | INT | FK, UNIQUE, NULL | شناسه پرداخت مرتبط |
| `transaction_type` | ENUM | NOT NULL | نوع تراکنش |
| `amount` | DECIMAL(12,2) | NOT NULL | مبلغ تراکنش |
| `balance_after` | DECIMAL(12,2) | NULL | موجودی پس از تراکنش |
| `transaction_status` | ENUM | DEFAULT PENDING | وضعیت تراکنش |
| `description` | VARCHAR(255) | NULL | توضیحات |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | زمان ثبت تراکنش |

**Transaction Type Values:**

| Type | Description |
|---|---|
| `DEPOSIT` | افزایش موجودی کیف پول |
| `PAYMENT` | پرداخت از کیف پول |
| `REFUND` | بازگشت وجه به کیف پول |
| `ADJUSTMENT` | اصلاح دستی موجودی توسط مدیر مجاز |

**Transaction Status Values:**

| Status | Description |
|---|---|
| `PENDING` | در انتظار انجام |
| `SUCCESS` | تراکنش موفق |
| `FAILED` | تراکنش ناموفق |

**Important Rules:**

- هر تراکنش به یک کیف پول تعلق دارد.
- تراکنش‌های مربوط به پرداخت یا شارژ کیف پول به یک رکورد در جدول `payments` متصل می‌شوند.
- پرداخت مستقیم بانکی برای رزرو، نیازی به ثبت تراکنش کیف پول ندارد.
- برای شارژ کیف پول، پس از تأیید پرداخت درگاه، تراکنش `DEPOSIT` ثبت می‌شود.
- برای پرداخت از کیف پول، تراکنش `PAYMENT` ثبت می‌شود.
- برای بازگشت وجه به کیف پول، تراکنش `REFUND` ثبت می‌شود.
- مقدار `balance_after` موجودی کیف پول پس از انجام تراکنش را نگهداری می‌کند.

---

## 4. Database Relationships

ارتباط بین جداول به شکل زیر است:

| Parent Table | Child Table | Relationship | Foreign Key |
|---|---|---|---|
| `customers` | `reservations` | One-to-Many | `customer_id` |
| `customers` | `wallets` | One-to-One | `customer_id` |
| `parking_spaces` | `reservations` | One-to-Many | `space_id` |
| `tariffs` | `reservations` | One-to-Many | `tariff_id` |
| `admins` | `reservations` | One-to-Many | `entry_by_admin_id` |
| `admins` | `reservations` | One-to-Many | `exit_by_admin_id` |
| `reservations` | `payments` | One-to-Many | `reservation_id` |
| `wallets` | `wallet_transactions` | One-to-Many | `wallet_id` |
| `payments` | `wallet_transactions` | One-to-Zero-or-One | `payment_id` |

### ERD

نمودار ارتباط جداول در فایل زیر قرار دارد:

`ERD.png`

---

## 5. Main Business Logic

### 5.1. Reservation Process

1. مشتری وارد سامانه می‌شود.
2. جایگاه‌های آزاد را مشاهده می‌کند.
3. یک جایگاه آزاد را انتخاب می‌کند.
4. سامانه رزرو را ایجاد می‌کند.
5. مشتری مبلغ ساعت اول را پرداخت می‌کند.
6. پس از تأیید پرداخت، رزرو تأیید می‌شود.
7. زمان رزرو و مهلت مراجعه ثبت می‌شوند.
8. اگر مشتری در مهلت مقرر مراجعه کند، ورود خودرو ثبت می‌شود.
9. اگر مشتری مراجعه نکند، رزرو منقضی می‌شود و جایگاه آزاد خواهد شد.

### 5.2. Payment Process

مشتری برای پرداخت می‌تواند از دو روش استفاده کند:

**روش اول: درگاه بانکی**

- مشتری پرداخت را از طریق درگاه انجام می‌دهد.
- Backend نتیجه پرداخت را از درگاه بررسی می‌کند.
- پس از تأیید موفقیت، پرداخت ثبت و وضعیت آن SUCCESS می‌شود.

**روش دوم: کیف پول**

- موجودی کیف پول بررسی می‌شود.
- اگر موجودی کافی باشد، مبلغ از کیف پول کسر می‌شود.
- رکورد پرداخت در `payments` ثبت می‌شود.
- تراکنش متناظر در `wallet_transactions` ثبت می‌شود.

### 5.3. Wallet Recharge Process

1. مشتری مبلغ موردنظر را برای شارژ انتخاب می‌کند.
2. یک پرداخت با نوع `TOPUP` ایجاد می‌شود.
3. مشتری به درگاه بانکی هدایت می‌شود.
4. Backend نتیجه پرداخت را بررسی می‌کند.
5. در صورت موفقیت، موجودی کیف پول افزایش می‌یابد.
6. تراکنش `DEPOSIT` در جدول `wallet_transactions` ثبت می‌شود.

### 5.4. Final Payment Process

1. کارمند زمان خروج خودرو را ثبت می‌کند.
2. هزینه نهایی براساس مدت محاسبه‌شده و تعرفه ذخیره‌شده در رزرو تعیین می‌شود.
3. مبلغ پرداخت اولیه از هزینه نهایی کسر می‌شود.
4. مشتری مبلغ باقی‌مانده را پرداخت می‌کند.
5. پس از تسویه موفق، وضعیت رزرو COMPLETED می‌شود.
6. جایگاه به وضعیت AVAILABLE تغییر می‌کند.

---

## 6. Backend Implementation Notes

موارد زیر باید در منطق Backend پیاده‌سازی شوند:

1. جلوگیری از رزرو هم‌زمان یک جایگاه توسط چند مشتری.
2. بررسی موجودی کیف پول قبل از پرداخت.
3. جلوگیری از منفی شدن موجودی کیف پول.
4. ثبت اتمیک پرداخت و تراکنش کیف پول.
5. بررسی صحت پاسخ درگاه بانکی قبل از تأیید پرداخت.
6. جلوگیری از پردازش چندباره callback درگاه.
7. آزادسازی جایگاه پس از انقضای رزرو.
8. آزادسازی جایگاه پس از خروج و تسویه موفق.
9. محاسبه هزینه نهایی براساس زمان رزرو تا زمان خروج.
10. حفظ قیمت تعرفه در رزروهای قبلی هنگام تغییر تعرفه‌ها.

**Concurrency and Transactions:**

برای جلوگیری از مشکلات ناشی از درخواست‌های هم‌زمان، عملیات حساس مانند رزرو جایگاه، کسر موجودی کیف پول و ثبت پرداخت باید با استفاده از تراکنش‌های دیتابیس انجام شوند.

در Django می‌توان از امکانات زیر استفاده کرد:

- `transaction.atomic()`
- `select_for_update()`

**Payment Security:**

نتیجه پرداخت درگاه نباید صرفاً براساس اطلاعات برگشتی مرورگر مشتری تأیید شود. Backend باید پرداخت را با سرویس درگاه اعتبارسنجی کند و از پردازش تکراری یک تراکنش جلوگیری کند.

---

## 7. Database Setup

برای ایجاد دیتابیس و جدول‌ها:

1. MySQL را نصب و اجرا کنید.
2. فایل `parking_database.sql` را در MySQL Workbench باز کنید.
3. دستورات SQL را اجرا کنید.
4. از ایجاد موفقیت‌آمیز هر ۸ جدول اطمینان حاصل کنید.

Database Name:

`parking_reservation`

---

## 8. Important Notes

- تمام شناسه‌های اصلی از نوع INT و AUTO_INCREMENT هستند.
- کلیدهای خارجی برای حفظ ارتباط و یکپارچگی داده‌ها استفاده شده‌اند.
- موتور ذخیره‌سازی جداول InnoDB است.
- برای ذخیره اطلاعات متنی از utf8mb4 استفاده می‌شود.
- رمز عبور کاربران باید به‌صورت هش‌شده ذخیره شود.
- اطلاعات اتصال به دیتابیس و رمز عبور آن نباید در مخزن عمومی GitHub قرار بگیرد.
- هرگونه تغییر در ساختار دیتابیس باید در فایل SQL و این مستندات نیز اعمال شود.

---

**Document:** Database Documentation  
**Project:** Online Parking Reservation  
**Database:** parking_reservation  
**Version:** 1.0
