import {useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {register} from '../services/auth';
export default function Register(){
 const [form,setForm]=useState({name:'',phone:'',username:'',password:''}),[error,setError]=useState(''),[busy,setBusy]=useState(false);const nav=useNavigate();
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 async function submit(e){e.preventDefault();setError('');setBusy(true);try{await register(form);nav('/user-panel')}catch(x){setError(x.message)}finally{setBusy(false)}}
 return <main className="auth-page"><form className="card auth-card" onSubmit={submit}><h1>ایجاد حساب کاربری</h1><p className="muted">اطلاعات خود را برای ثبت‌نام وارد کنید.</p>
 <label>نام و نام خانوادگی<input name="name" value={form.name} onChange={change} required maxLength="100"/></label>
 <label>شماره موبایل<input name="phone" dir="ltr" inputMode="tel" placeholder="09123456789" value={form.phone} onChange={change} required/></label>
 <label>نام کاربری<input name="username" dir="ltr" value={form.username} onChange={change} required minLength="3" maxLength="30"/></label>
 <label>رمز عبور<input name="password" type="password" value={form.password} onChange={change} required minLength="6"/></label>
 {error&&<p className="error">{error}</p>}<button disabled={busy}>{busy?'در حال ثبت‌نام...':'ثبت‌نام'}</button><p className="muted">قبلاً ثبت‌نام کرده‌اید؟ <Link to="/login">ورود</Link></p></form></main>;
}
