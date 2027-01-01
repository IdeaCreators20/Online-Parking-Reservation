import {useEffect,useState} from 'react';
import {getSpaces,getReservations,getTraffic,updateSpace,registerEntry,registerExit,verifyPayment,getTariffs,updateTariff,money,dateTime,statusLabel} from '../services/parking';
export default function AdminPanel(){
 const [spaces,setSpaces]=useState([]),[reservations,setReservations]=useState([]),[traffic,setTraffic]=useState([]),[tariffs,setTariffs]=useState([]);
 const [first,setFirst]=useState('50000'),[extra,setExtra]=useState('30000'),[method,setMethod]=useState('WALLET'),[error,setError]=useState(''),[notice,setNotice]=useState('');
 async function load(){const [s,r,t,tf]=await Promise.all([getSpaces(),getReservations(),getTraffic(),getTariffs()]);setSpaces(s);setReservations(r);setTraffic(t);setTariffs(tf)}
 // Initial API fetch: state is updated asynchronously after the network request completes.
 // eslint-disable-next-line react-hooks/set-state-in-effect
 useEffect(()=>{load().catch(e=>setError(e.message))},[]);
 async function act(fn,success){setError('');setNotice('');try{const result=await fn();if(result?.paymentStatus==='PENDING'&&result.paymentId)await verifyPayment(result.paymentId);setNotice(success);await load()}catch(e){setError(e.message)}}
 async function setSpace(s,status){await act(()=>updateSpace(s.spaceId,status),'وضعیت جایگاه به‌روزرسانی شد.')}
 async function entry(r){await act(()=>registerEntry(r.reservation_id),'ورود خودرو ثبت شد.')}
 async function exit(r){await act(()=>registerExit(r.reservation_id,method),'خروج خودرو و تسویه با موفقیت ثبت شد.')}
 async function tariff(e){e.preventDefault();await act(()=>updateTariff({firstHourPrice:Number(first),additionalHourPrice:Number(extra)}),'تعرفه جدید ثبت شد.')}
 const income=traffic.reduce((sum,t)=>sum+Number(t.cost||0),0);
 const counts={AVAILABLE:spaces.filter(s=>s.status==='AVAILABLE').length,RESERVED:spaces.filter(s=>s.status==='RESERVED').length,OCCUPIED:spaces.filter(s=>s.status==='OCCUPIED').length,OUT_OF_SERVICE:spaces.filter(s=>s.status==='OUT_OF_SERVICE').length};
 return <main className="container page-content"><div className="page-heading"><div><span className="eyebrow">ADMINISTRATION</span><h1>پنل مدیریت</h1></div></div>
 {error&&<p className="alert error">{error}</p>}{notice&&<p className="alert success">{notice}</p>}
 <section className="summary-grid">{Object.entries(counts).map(([k,v])=><div className="summary card" key={k}><span>{statusLabel[k]}</span><strong>{v}</strong></div>)}</section>
 <section className="summary-grid"><div className="summary card"><span>درآمد ثبت‌شده</span><strong>{money(income)} ریال</strong></div><div className="summary card"><span>تعداد رزروها</span><strong>{reservations.length}</strong></div><div className="summary card"><span>ترددهای ثبت‌شده</span><strong>{traffic.length}</strong></div></section>
 <section className="card section-card"><h2>مدیریت جایگاه‌ها</h2><div className="parking-grid">{spaces.map(s=><div className={`parking-space ${s.status.toLowerCase()}`} key={s.spaceId}><b>{s.spaceNumber}</b><small>{statusLabel[s.status]}</small>{['AVAILABLE','OUT_OF_SERVICE'].includes(s.status)&&<button className="tiny-button" onClick={()=>setSpace(s,s.status==='AVAILABLE'?'OUT_OF_SERVICE':'AVAILABLE')}>{s.status==='AVAILABLE'?'خروج از سرویس':'فعال‌سازی'}</button>}</div>)}</div></section>
 <section className="card section-card"><h2>مدیریت رزروها و تردد</h2><div className="inline-form"><label>روش تسویه هنگام خروج<select value={method} onChange={e=>setMethod(e.target.value)}><option value="WALLET">کیف پول مشتری</option><option value="GATEWAY">درگاه (حالت آزمایشی)</option></select></label></div>
 <div className="table-wrap"><table><thead><tr><th>رزرو</th><th>مشتری</th><th>پلاک</th><th>جایگاه</th><th>وضعیت</th><th>ثبت ورود/خروج</th></tr></thead><tbody>{reservations.map(r=><tr key={r.reservation_id}><td>{r.reservation_id}</td><td>{r.name}</td><td>{r.plate}</td><td>{r.space_code}</td><td>{statusLabel[r.status]||r.status}</td><td>{r.status==='RESERVED'&&<button onClick={()=>entry(r)}>ثبت ورود</button>}{r.status==='OCCUPIED'&&<button onClick={()=>exit(r)}>ثبت خروج و تسویه</button>}</td></tr>)}{!reservations.length&&<tr><td colSpan="6">رزروی ثبت نشده است.</td></tr>}</tbody></table></div></section>
 <section className="card section-card"><h2>تعرفه‌های پارکینگ</h2><form className="inline-form" onSubmit={tariff}><label>هزینه ساعت اول (ریال)<input type="number" min="1" value={first} onChange={e=>setFirst(e.target.value)} required/></label><label>هزینه هر ساعت اضافه (ریال)<input type="number" min="0" value={extra} onChange={e=>setExtra(e.target.value)} required/></label><button>ثبت تعرفه جدید</button></form>
 <div className="table-wrap"><table><thead><tr><th>شناسه</th><th>ساعت اول</th><th>ساعت اضافه</th><th>فعال</th><th>شروع اعتبار</th></tr></thead><tbody>{tariffs.map(t=><tr key={t.tariff_id}><td>{t.tariff_id}</td><td>{money(t.first_hour_price)}</td><td>{money(t.additional_hour_price)}</td><td>{t.is_active?'بله':'خیر'}</td><td>{dateTime(t.effective_from)}</td></tr>)}</tbody></table></div></section>
 <section className="card section-card"><h2>گزارش تردد</h2><div className="table-wrap"><table><thead><tr><th>مشتری</th><th>پلاک</th><th>جایگاه</th><th>ورود</th><th>خروج</th><th>هزینه</th><th>وضعیت</th></tr></thead><tbody>{traffic.map(t=><tr key={t.trafficId}><td>{t.driver}</td><td>{t.plate}</td><td>{t.spaceNumber}</td><td>{dateTime(t.entryAt)}</td><td>{dateTime(t.exitAt)}</td><td>{money(t.cost)} ریال</td><td>{statusLabel[t.status]}</td></tr>)}{!traffic.length&&<tr><td colSpan="7">هنوز ترددی ثبت نشده است.</td></tr>}</tbody></table></div></section>
 </main>
}
