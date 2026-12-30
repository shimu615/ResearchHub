import {Link,useNavigate} from 'react-router-dom';
import {BookOpen,LogOut,Plus} from 'lucide-react';
export default function Navbar({user,onNew}) {
 const nav=useNavigate();
 function logout(){localStorage.removeItem('rh_token');localStorage.removeItem('rh_user');nav('/login');window.location.reload();}
 return <header className="nav"><Link className="brand" to="/"><span className="brand-icon"><BookOpen size={20}/></span>ResearchHub</Link><div className="nav-right">{user&&<><span className="welcome">Hi, {user.name}</span><button className="btn small" onClick={onNew}><Plus size={16}/> New project</button><button className="icon-btn" title="Log out" onClick={logout}><LogOut size={18}/></button></>}</div></header>;
}
