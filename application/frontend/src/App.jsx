import {BrowserRouter,Routes,Route,Navigate,Link,useNavigate} from 'react-router-dom';
import {getCurrentUser,logout} from './services/auth';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UserPanel from './pages/UserPanel';
import AdminPanel from './pages/AdminPanel';
import Payment from './pages/Payment';
import './index.css';

function Shell({children}){
  const user=getCurrentUser(), navigate=useNavigate();
  const signOut=()=>{logout();navigate('/');};
  return <><header className="top"><Link className="brand" to="/">پاراستن <small>رزرو آنلاین پارکینگ</small></Link><nav>
    <Link to="/">صفحه اصلی</Link>{user&&<Link to={user.role==='ADMIN'?'/admin':'/user-panel'}>پنل کاربری</Link>}
    {user?<><span className="welcome">{user.name}</span><button className="link-button" onClick={signOut}>خروج</button></>:<><Link to="/login">ورود</Link><Link to="/register">ثبت‌نام</Link></>}
  </nav></header>{children}<footer>سامانه رزرو آنلاین پارکینگ پاراستن</footer></>;
}
function Guard({children,admin=false}){const user=getCurrentUser();if(!user)return <Navigate to="/login" replace/>;if(admin&&user.role!=='ADMIN')return <Navigate to="/user-panel" replace/>;return children;}
export default function App(){return <BrowserRouter><Shell><Routes>
  <Route path="/" element={<Dashboard/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
  <Route path="/user-panel" element={<Guard><UserPanel/></Guard>}/><Route path="/payment" element={<Guard><Payment/></Guard>}/>
  <Route path="/admin" element={<Guard admin><AdminPanel/></Guard>}/><Route path="*" element={<Navigate to="/" replace/>}/>
</Routes></Shell></BrowserRouter>}
