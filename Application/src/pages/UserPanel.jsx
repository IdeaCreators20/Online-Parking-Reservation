import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser,getData,subscribeData,addVehicle,deleteVehicle,createReservation,cancelReservation,formatMoney,logout,normalizeDigits } from '../utils/parking';
import './UserPanel.css';
export default function UserPanel(){
  const navigate=useNavigate();const user=getCurrentUser();const username=user.username;
  const [data,setData]=useState(getData());const [vehicleForm,setVehicleForm]=useState({part2:'',letter:'',part3:'',region:'',model:''});
  const [selectedVehicle,setSelectedVehicle]=useState('');const [selectedSpot,setSelectedSpot]=useState('');const [hours,setHours]=useState('2');const [error,setError]=useState('');const [showFinancial,setShowFinancial]=useState(false);
  const refresh=()=>setData(getData());useEffect(()=>subscribeData(refresh),[]);
  const vehicles=useMemo(()=>data.vehicles.filter(v=>v.owner===username),[data,username]);
  const active=data.reservations.find(r=>r.username===username&&r.status==='active');
  const history=[...data.reservations.filter(r=>r.username===username),...data.transactions.filter(t=>t.username===username)].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
  const balance=Number(data.walletBalances[username]||0);
  const handleLogout=()=>{logout();navigate('/');};
  const addCar=e=>{e.preventDefault();setError('');try{const v={...vehicleForm,part2:normalizeDigits(vehicleForm.part2),part3:normalizeDigits(vehicleForm.part3),region:normalizeDigits(vehicleForm.region)};addVehicle(v,username);setVehicleForm({part2:'',letter:'',part3:'',region:'',model:''});refresh();}catch(err){setError(err.message);}};
  const reserve=e=>{e.preventDefault();setError('');try{createReservation(username,selectedVehicle,selectedSpot,hours);setSelectedSpot('');refresh();}catch(err){setError(err.message);}};
  const cancel=()=>{if(!active)return;if(window.confirm('از لغو رزرو مطمئن هستید؟')){try{cancelReservation(active.id,username);refresh();}catch(err){setError(err.message);}}};
  const removeCar=id=>{if(window.confirm('خودرو حذف شود؟')){try{deleteVehicle(id,username);refresh();}catch(err){setError(err.message);}}};
  const available=data.spots.filter(s=>s.status==='free');
  return <div className="userpanel-page" dir="rtl"><div className="up-bg" aria-hidden="true"/>
    <header className="up-topbar"><div className="up-topbar-inner"><div className="up-brand"><div className="up-sign">P</div><div className="up-brand-text"><span className="up-brand-title">پنل کاربری</span><span className="up-brand-sub">پارکینگ پاراستن</span></div></div><div style={{display:'flex',gap:10}}><Link to="/" className="up-btn-outline">داشبورد</Link><button type="button" onClick={handleLogout} className="up-btn-outline">خروج</button></div></div></header>
    <div className="up-layout"><aside className="up-glass up-sidebar"><p className="up-user-name">{user.name}</p><p className="up-user-role">{user.phone||'کاربر سامانه'}</p>
      <div className="up-wallet-box"><span className="up-wallet-label">موجودی کیف پول</span><span className="up-wallet-amount">{formatMoney(balance)} ریال</span><Link to="/payment" className="up-btn-primary" style={{marginTop:8}}>افزایش موجودی</Link></div>
      <div className="up-hours">ساعت کاری: ۲۴ ساعته</div><nav className="up-menu"><Link to="/">داشبورد</Link><Link to="/user-panel" className="active">پروفایل من</Link><a href="#reservation">رزرو جای پارک جدید</a><a href="#history">تاریخچه ترددها</a>
        <button type="button" className={`up-dropdown-btn ${showFinancial?'open':''}`} onClick={()=>setShowFinancial(!showFinancial)}><span>گزارشات مالی</span><span className="up-arrow">▾</span></button>{showFinancial&&<div className="up-submenu"><Link to="/payment">افزایش مقدار کیف پول</Link><a href="#history">گردش مالی</a></div>}</nav>
      <button type="button" onClick={handleLogout} className="up-btn-outline up-full up-logout">خروج از حساب</button></aside>
      <main className="up-content">
        {error&&<p role="alert" style={{background:'#7f1d1d',padding:12,borderRadius:10,marginBottom:14}}>{error}</p>}
        <div className="up-cards"><section className="up-glass up-card"><h2>رزرو فعال شما</h2>
          {active?<div className="up-reserve-box"><span className="up-badge">{active.spotId} - رزرو شده</span><div className="up-reserve-info"><p>تاریخ شروع: <strong>{new Date(active.createdAt).toLocaleString('fa-IR')}</strong></p><p>خودرو: <strong>{active.vehiclePlate}</strong></p><p>مدت رزرو: <strong>{active.hours} ساعت</strong></p><p>هزینه تخمینی: <strong>{formatMoney(active.price)} ریال</strong></p></div><div className="up-btn-row"><button type="button" className="up-btn-soft" onClick={cancel}>لغو رزرو</button></div></div>:<p className="up-muted">در حال حاضر رزرو فعالی ندارید. از بخش رزرو جای پارک اقدام کنید.</p>}
        </section>
        <section className="up-glass up-card"><h2>اطلاعات خودروهای من</h2><form className="up-plate-form" onSubmit={addCar}><label className="up-label">پلاک خودروی خود را وارد کنید</label>
          <div className="up-plate" dir="ltr"><div className="up-plate-flag"><span className="up-flag"/><small>I.R.<br/>IRAN</small></div>
            <input className="up-p2" value={vehicleForm.part2} onChange={e=>setVehicleForm({...vehicleForm,part2:e.target.value})} inputMode="numeric" maxLength="2" placeholder="۱۱" aria-label="دو رقم اول" required/>
            <select className="up-pl" value={vehicleForm.letter} onChange={e=>setVehicleForm({...vehicleForm,letter:e.target.value})} aria-label="حرف پلاک" required><option value="">حرف</option>{'الف ب پ ت ث ج د ز س ص ط ع ق ل م ن و هـ ی ژ'.split(' ').map(x=><option key={x}>{x}</option>)}</select>
            <input className="up-p3" value={vehicleForm.part3} onChange={e=>setVehicleForm({...vehicleForm,part3:e.target.value})} inputMode="numeric" maxLength="3" placeholder="۴۳۲" aria-label="سه رقم وسط" required/>
            <div className="up-plate-region"><small>ایران</small><input className="up-p2" value={vehicleForm.region} onChange={e=>setVehicleForm({...vehicleForm,region:e.target.value})} inputMode="numeric" maxLength="2" placeholder="۸۹" aria-label="کد شهر" required/></div>
          </div><input className="up-field" value={vehicleForm.model} onChange={e=>setVehicleForm({...vehicleForm,model:e.target.value})} placeholder="مدل و رنگ خودرو (مثلاً پژو ۲۰۶ خاکستری)" required/>
          <button type="submit" className="up-btn-primary up-full">+ افزودن خودرو جدید</button></form>
          <div className="vehicle-list">{vehicles.map(v=><div className="vehicle-row" key={v.id}><span><strong dir="ltr">{v.plate}</strong><small>{v.model}</small></span><button type="button" onClick={()=>removeCar(v.id)}>حذف</button></div>)}{!vehicles.length&&<p className="up-muted">هنوز خودرویی ثبت نکرده‌اید.</p>}</div>
        </section></div>
        <section id="reservation" className="up-glass up-card"><h2>رزرو جای پارک</h2><p className="up-muted">ابتدا خودرو و مدت زمان را انتخاب کنید، سپس یک جایگاه آزاد را از نقشه انتخاب کنید.</p>
          <form onSubmit={reserve} className="reservation-form"><label>خودرو<select value={selectedVehicle} onChange={e=>setSelectedVehicle(e.target.value)} required><option value="">انتخاب خودرو</option>{vehicles.map(v=><option key={v.id} value={v.id}>{v.plate} - {v.model}</option>)}</select></label>
          <label>مدت رزرو<select value={hours} onChange={e=>setHours(e.target.value)}><option value="1">۱ ساعت</option><option value="2">۲ ساعت</option><option value="4">۴ ساعت</option><option value="8">۸ ساعت</option><option value="12">۱۲ ساعت</option><option value="24">۲۴ ساعت</option></select></label>
          <div className="spot-picker"><p className="up-label">جایگاه آزاد را انتخاب کنید ({available.length} جایگاه)</p><div className="user-spots">{data.spots.map(s=><button type="button" key={s.id} disabled={s.status!=='free'||!!active} onClick={()=>setSelectedSpot(s.id)} className={`user-spot ${s.status} ${selectedSpot===s.id?'selected':''}`} title={s.status==='free'?'انتخاب جایگاه':s.status==='repair'?'در حال تعمیر':s.status==='reserved'?'رزرو شده':'اشغال'}>{s.id}</button>)}</div></div>
          <p className="up-muted">هزینه تقریبی: {formatMoney(Number(hours)*50000)} ریال</p><button className="up-btn-primary" type="submit" disabled={!selectedSpot||!selectedVehicle||!!active}>ثبت رزرو جای پارک</button>
        </form>
        </section>
        <section id="history" className="up-glass up-card"><h2>تاریخچه رزروها و تراکنش‌ها</h2><div className="up-table-wrap"><table><thead><tr><th>تاریخ</th><th>شرح</th><th>جای پارک / مبلغ</th><th>مدت</th><th>وضعیت</th></tr></thead><tbody>{history.map(item=><tr key={item.id}><td>{new Date(item.createdAt).toLocaleString('fa-IR')}</td><td>{item.type||'رزرو جای پارک'}</td><td>{item.spotId||`${formatMoney(item.amount)} ریال`}</td><td>{item.hours?`${item.hours} ساعت`:'—'}</td><td>{item.status==='active'?'فعال':item.status==='cancelled'?'لغو شده':item.status==='موفق'?'موفق':'—'}</td></tr>)}{!history.length&&<tr><td colSpan="5">هنوز سابقه‌ای ثبت نشده است.</td></tr>}</tbody></table></div></section>
      </main>
    </div>
  </div>;
}
