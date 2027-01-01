# مستندات پایگاه داده پاراستن
## Online Parking Reservation System

پایگاه داده پروژه با MySQL و موتور InnoDB طراحی شده و با مدل‌های UML سند مرجع فنی هماهنگ است. تمام مبالغ در این پروژه بر حسب ریال ذخیره می‌شوند.

## جدول‌ها

| جدول | مدل UML | کاربرد |
|---|---|---|
| `users` | User | اطلاعات مشتری و مدیر با نقش USER یا ADMIN |
| `vehicles` | Vehicle | خودروهای متعلق به کاربران |
| `parking_spaces` | ParkingSpace | جایگاه‌ها و وضعیت آن‌ها |
| `reservations` | Reservation | رزرو، زمان ورود و خروج، تعرفه ثابت‌شده و هزینه |
| `wallets` | Wallet | موجودی کیف پول؛ هر کاربر یک کیف پول |
| `wallet_transactions` | Transaction | گردش مالی کیف پول |
| `payments` | Payment | پرداخت اولیه، نهایی و شارژ کیف پول |
| `traffic` | Traffic | ثبت زمان واقعی ورود و خروج |
| `tariffs` | Tariff | تعرفه ساعت اول و ساعت‌های اضافه |

## وضعیت‌ها

- SpaceStatus: `AVAILABLE`, `RESERVED`, `OCCUPIED`, `OUT_OF_SERVICE`
- ReservationStatus: `PENDING_PAYMENT`, `RESERVED`, `OCCUPIED`, `COMPLETED`, `EXPIRED`, `CANCELLED`
- UserRole: `USER`, `ADMIN`
- PaymentType: `INITIAL`, `FINAL`, `TOPUP`
- PaymentMethod: `GATEWAY`, `WALLET`
- PaymentStatus: `PENDING`, `SUCCESS`, `FAILED`, `CANCELLED`
- TransactionType: `DEPOSIT`, `PAYMENT`, `REFUND`, `ADJUSTMENT`
- TransactionStatus: `SUCCESS`, `FAILED`, `PENDING`

`PENDING_PAYMENT` وضعیت فنی میان انتخاب جایگاه و تکمیل پرداخت اولیه است. این وضعیت برای جلوگیری از رزرو هم‌زمان یک جایگاه در حین پرداخت اضافه شده است.

## روابط اصلی

- User یک‌به‌چند Vehicle، Reservation و Payment دارد.
- User با Wallet رابطه یک‌به‌یک دارد.
- ParkingSpace و Tariff هرکدام یک‌به‌چند Reservation دارند.
- Vehicle یک‌به‌چند Reservation دارد.
- Reservation یک‌به‌چند Payment و یک‌به‌یک Traffic دارد.
- Wallet یک‌به‌چند Transaction دارد.
- Transaction در صورت ارتباط با پرداخت، به Payment متصل می‌شود.
- ورود و خروج توسط کاربری با نقش ADMIN ثبت می‌شود.

## قوانین مهم

1. پس از ثبت‌نام، کیف پول با موجودی صفر ساخته می‌شود.
2. تنها جایگاه `AVAILABLE` قابل رزرو است.
3. مبلغ پرداخت اولیه برابر تعرفه ساعت اول است.
4. پس از پرداخت موفق، `reserved_at` ثبت و مهلت مراجعه ۶۰ دقیقه تعیین می‌شود.
5. برای پرداخت درگاه، جایگاه در مدت کوتاه پرداخت به‌صورت موقت قفل می‌شود؛ پرداخت تأییدنشده پس از ۱۵ دقیقه لغو و جایگاه آزاد می‌شود.
6. اگر مشتری تا پایان مهلت مراجعه نکند، رزرو `EXPIRED` و جایگاه `AVAILABLE` می‌شود.
7. هزینه نهایی از `reserved_at` تا `actual_exit` محاسبه می‌شود، نه از زمان ورود واقعی.
8. هر ساعت ناقص به یک ساعت کامل گرد می‌شود. مبلغ نهایی برابر هزینه ساعت اول به‌علاوه هزینه ساعات اضافه است.
9. قیمت‌های تعرفه در زمان رزرو در خود رزرو ذخیره می‌شوند تا تغییر تعرفه بر رزرو قبلی اثر نگذارد.
10. جایگاه پس از تسویه موفق آزاد می‌شود.
11. ستون محاسباتی `active_space_id` و قید یکتایی آن مانع وجود بیش از یک رزرو فعال برای یک جایگاه می‌شود.

## راه‌اندازی

فایل `parking_reservation.sql` را در MySQL Workbench اجرا کنید. این اسکریپت دیتابیس `parastn`، جدول‌ها، ۵۰ جایگاه اولیه و یک تعرفه نمونه ایجاد می‌کند.

> اجرای اسکریپت، جدول‌های هم‌نام قبلی را حذف و از نو ایجاد می‌کند. اگر اطلاعات مهمی دارید، پیش از اجرا از دیتابیس نسخه پشتیبان بگیرید.
