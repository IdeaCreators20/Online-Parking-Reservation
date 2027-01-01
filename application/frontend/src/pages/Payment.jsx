import {useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {topup,verifyPayment,money} from '../services/parking';
export default function Payment(){
 const [amount,setAmount]=useState('200000'),[error,setError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false);const nav=useNavigate();
 async function submit(e){e.preventDefault();setError('');setNotice('');setBusy(true);try{const p=await topup(Number(amount));await verifyPayment(p.paymentId);setNotice('شارژ آزمایشی با موفقیت انجام شد.');setTimeout(()=>nav('/user-panel'),900)}catch(e){setError(e.message)}finally{setBusy(false)}}
 return <main className="auth-page"><form className="card auth-card" onSubmit={submit}><span className="eyebrow">WALLET</span><h1>شارژ کیف پول</h1><p className="muted">مبلغ موردنظر را به ریال وارد کنید. در نسخه فعلی، پرداخت درگاه در حالت شبیه‌سازی آموزشی است.</p>
 <label>مبلغ شارژ (ریال)<input type="number" min="10000" step="1000" value={amount} onChange={e=>setAmount(e.target.value)} required/></label>
 <p className="muted">مبلغ قابل پرداخت: <b>{money(amount)} ریال</b></p>{error&&<p className="alert error">{error}</p>}{notice&&<p className="alert success">{notice}</p>}
 <button disabled={busy}>{busy?'در حال پردازش...':'پرداخت و شارژ کیف پول'}</button><Link className="text-link" to="/user-panel">بازگشت به پنل کاربری</Link></form></main>
}
