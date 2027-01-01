import {useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {login} from '../services/auth';
export default function Login(){
 const [username,setUsername]=useState(''),[password,setPassword]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);const nav=useNavigate();
 async function submit(e){e.preventDefault();setBusy(true);setError('');try{const u=await login(username,password);nav(u.role==='ADMIN'?'/admin':'/user-panel')}catch(x){setError(x.message)}finally{setBusy(false)}}
 return <main className="auth-page"><form className="card auth-card" onSubmit={submit}><h1>ورود به پاراستن</h1><p className="muted">برای ادامه وارد حساب کاربری خود شوید.</p>
 <label>نام کاربری<input dir="ltr" value={username} onChange={e=>setUsername(e.target.value)} required autoComplete="username"/></label>
 <label>رمز عبور<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/></label>
 {error&&<p className="error">{error}</p>}<button disabled={busy}>{busy?'در حال ورود...':'ورود'}</button><p className="muted">حساب ندارید؟ <Link to="/register">ثبت‌نام کنید</Link></p></form></main>;
}
