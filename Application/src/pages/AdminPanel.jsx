import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, getData, getAdminStats, subscribeData, updateSpotStatus, upsertTraffic, deleteTraffic, formatMoney, logout } from '../utils/parking';
import './AdminPanel.css';

const toLocal = value => value ? new Date(value).toLocaleString('fa-IR') : '—';
export default function AdminPanel() {
  const navigate = useNavigate(); const user = getCurrentUser();
  const [data,setData] = useState(getData()); const [query,setQuery] = useState(''); const [filter,setFilter] = useState('all');
  const [sort,setSort] = useState('new'); const [editing,setEditing] = useState(null); const [showForm,setShowForm] = useState(false); const [error,setError] = useState('');
  const [form,setForm] = useState({driver:'',plate:'',spotId:'',type:'روزانه',status:'در حال توقف',cost:'0'});
  const refresh = () => setData(getData());
  useEffect(() => subscribeData(refresh), []);
  const stats = getAdminStats();
  const traffic = useMemo(() => {
    let rows = [...data.traffic];
    if(query.trim()) { const q=query.toLowerCase(); rows=rows.filter(t=>[t.driver,t.plate,t.spotId,t.username].some(v=>String(v||'').toLowerCase().includes(q))); }
    if(filter!=='all') rows=rows.filter(t=>t.status===filter);
    rows.sort((a,b)=>sort==='old'?new Date(a.entryAt)-new Date(b.entryAt):new Date(b.entryAt)-new Date(a.entryAt)); return rows;
  },[data,query,filter,sort]);
  const doLogout=()=>{logout();navigate('/');};
  const openEdit = row => {setEditing(row);setForm({driver:row.driver||'',plate:row.plate||'',spotId:row.spotId||'',type:row.type||'روزانه',status:row.status||'در حال توقف',cost:String(row.cost||0)});setShowForm(true);setError('');};
  const openAdd = () => {setEditing(null);setForm({driver:'',plate:'',spotId:'',type:'روزانه',status:'در حال توقف',cost:'0'});setShowForm(true);setError('');};
  const submitTraffic = e => {e.preventDefault(); if(!form.driver.trim()||!form.plate.trim()||!form.spotId.trim()){setError('نام راننده، پلاک و جای پارک الزامی است.');return;} upsertTraffic({...form,cost:Number(form.cost)||0,...(editing?{id:editing.id}:{username:'manual'})});setShowForm(false);refresh();};
  const changeSpot = (id,status) => {try{updateSpotStatus(id,status);refresh();setError('');}catch(e){setError(e.message);}};
  const remove = row => {if(window.confirm('این رکورد تردد حذف شود؟')){deleteTraffic(row.id);refresh();}};
  return <div className="admin-page" dir="rtl">
    <header className="topbar"><div className="brand"><span className="sign">P</span><span className="brand-name">پارکینگ پاراستن</span></div>
      <nav className="nav"><Link to="/">داشبورد</Link><Link to="/admin" className="active">مدیریت پارکینگ</Link><Link to="/user-panel">پنل کاربری</Link></nav>
      <div className="actions"><span className="avatar">{user?.name?.[0]||'م'}</span><button className="btn-ghost" onClick={doLogout}>خروج</button></div>
    </header>
    <section className="hero"><p className="welcome">خوش آمدید، {user?.name || 'مدیر سیستم'}</p><h1>پنل مدیریت پارکینگ</h1>
      <div className="stats">
        <div className="stat"><p className="stat-label">درآمد شارژ کیف پول</p><p className="stat-value">{formatMoney(stats.income)} <small>ریال</small></p></div>
        <div className="stat"><p className="stat-label">جایگاه‌های آزاد</p><p className="stat-value">{stats.free} <small>/ ۵۰</small></p></div>
        <div className="stat"><p className="stat-label">جایگاه‌های رزرو</p><p className="stat-value">{stats.reserved} <small>/ ۵۰</small></p></div>
        <div className="stat"><p className="stat-label">خودروهای حاضر</p><p className="stat-value">{stats.active}</p></div>
      </div>
    </section>
    <main className="content">
      <section><h2>مدیریت وضعیت جای پارک‌ها</h2><p style={{color:'var(--muted)',marginBottom:14}}>وضعیت هر جایگاه را تغییر دهید. جایگاه دارای رزرو فعال تا زمان لغو رزرو قابل آزادسازی نیست.</p>
        <div className="spots-admin">{data.spots.map(spot=><div key={spot.id} className={`spot-admin ${spot.status}`}><strong dir="ltr">{spot.id}</strong><select aria-label={`وضعیت ${spot.id}`} value={spot.status} onChange={e=>changeSpot(spot.id,e.target.value)}><option value="free">آزاد</option><option value="occupied">پر</option><option value="reserved">رزرو</option><option value="repair">تعمیر</option></select></div>)}</div>
      </section>
      <section><h2>تردد همه خودروها</h2>
        <div className="toolbar"><div className="search"><input type="search" placeholder="جستجو بر اساس پلاک، راننده یا جای پارک" value={query} onChange={e=>setQuery(e.target.value)}/></div>
          <div className="toolbar-btns"><select className="btn-ghost" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">همه وضعیت‌ها</option><option>در حال توقف</option><option>تسویه شده</option><option>لغو شده</option></select><button className="btn-ghost" onClick={()=>setSort(s=>s==='new'?'old':'new')}>مرتب‌سازی: {sort==='new'?'جدیدتر':'قدیمی‌تر'}</button><button className="btn-primary" onClick={openAdd}>+ ثبت تردد</button></div>
        </div>
        {error && <p role="alert" style={{color:'#f87171',marginBottom:12}}>{error}</p>}
        <div className="table-wrap"><table><thead><tr><th>وضعیت</th><th>پلاک خودرو</th><th>نام راننده</th><th>موقعیت پارک</th><th>نوع تردد</th><th>زمان ورود</th><th>هزینه (ریال)</th><th>عملیات</th></tr></thead>
          <tbody>{traffic.map(row=><tr key={row.id}><td><span className={`badge ${row.status==='در حال توقف'?'present':row.status==='تسویه شده'?'done':'settled'}`}>{row.status}</span></td><td dir="ltr">{row.plate}</td><td>{row.driver}</td><td className="en">{row.spotId}</td><td>{row.type}</td><td>{toLocal(row.entryAt)}</td><td className="en">{formatMoney(row.cost)}</td><td className="ops"><button className="op-edit" aria-label="ویرایش" onClick={()=>openEdit(row)}>✎</button><button className="op-del" aria-label="حذف" onClick={()=>remove(row)}>×</button></td></tr>)}
          {!traffic.length&&<tr><td colSpan="8" style={{textAlign:'center',padding:30}}>رکوردی برای نمایش وجود ندارد.</td></tr>}</tbody></table></div>
      </section>
      <section><h2>گزارش کاربران ثبت‌نام‌شده</h2><div className="table-wrap"><table><thead><tr><th>نام</th><th>نام کاربری</th><th>شماره تماس</th><th>نقش</th></tr></thead><tbody>{JSON.parse(localStorage.getItem('parking_users')||'[]').map(u=><tr key={u.username}><td>{u.name}</td><td dir="ltr">{u.username}</td><td dir="ltr">{u.phone||'—'}</td><td>{u.role==='admin'?'مدیر':'کاربر'}</td></tr>)}{!JSON.parse(localStorage.getItem('parking_users')||'[]').length&&<tr><td colSpan="4">هنوز کاربری ثبت نشده است.</td></tr>}</tbody></table></div></section>
    </main>
    {showForm&&<div className="admin-modal-backdrop"><form className="admin-modal" onSubmit={submitTraffic}><h2>{editing?'ویرایش تردد':'ثبت تردد جدید'}</h2>
      <label>نام راننده<input value={form.driver} onChange={e=>setForm({...form,driver:e.target.value})} required/></label><label>پلاک خودرو<input dir="ltr" value={form.plate} onChange={e=>setForm({...form,plate:e.target.value})} required/></label>
      <label>جای پارک<input dir="ltr" placeholder="P01" value={form.spotId} onChange={e=>setForm({...form,spotId:e.target.value.toUpperCase()})} required/></label><label>نوع تردد<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>روزانه</option><option>اشتراکی</option><option>رزرو آنلاین</option></select></label>
      <label>وضعیت<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>در حال توقف</option><option>تسویه شده</option><option>لغو شده</option></select></label><label>هزینه (ریال)<input type="number" min="0" value={form.cost} onChange={e=>setForm({...form,cost:e.target.value})}/></label>
      {error&&<p style={{color:'#dc2626'}}>{error}</p>}<div className="modal-actions"><button className="btn-primary" type="submit">ذخیره</button><button className="btn-ghost" type="button" onClick={()=>setShowForm(false)}>انصراف</button></div>
    </form></div>}
  </div>;
}
