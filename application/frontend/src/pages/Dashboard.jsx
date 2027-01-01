import {Link} from 'react-router-dom';
import {getCurrentUser} from '../services/auth';
export default function Dashboard(){const user=getCurrentUser();return <main className="container">
 <section className="hero"><div><span className="eyebrow">PARASTN PARKING</span><h1>جای پارک خود را<br/>هوشمندانه رزرو کنید</h1><p>مشاهده جایگاه‌های پارکینگ، رزرو آنلاین و پرداخت امن هزینه پارکینگ در یک سامانه یکپارچه.</p>
 <div className="actions">{user?<Link className="button" to={user.role==='ADMIN'?'/admin':'/user-panel'}>ورود به پنل</Link>:<><Link className="button" to="/register">شروع رزرو</Link><Link className="button secondary" to="/login">ورود</Link></>}</div></div><div className="hero-graphic"><div className="parking-icon">P</div><div className="parking-slots"><i/><i/><i/><i/><i/><i/></div><b>پارکینگ پاراستن</b></div></section>
 <section className="features"><article className="card"><h3>مشاهده جایگاه‌ها</h3><p>وضعیت آزاد، رزرو شده و اشغال‌شده را مشاهده کنید.</p></article><article className="card"><h3>رزرو آسان</h3><p>خودرو و جایگاه دلخواه را انتخاب و رزرو کنید.</p></article><article className="card"><h3>کیف پول و پرداخت</h3><p>کیف پول خود را شارژ و پرداخت‌های خود را مدیریت کنید.</p></article></section>
 </main>}
