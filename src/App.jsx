import {useState} from 'react';
import {Routes,Route,Navigate,useNavigate,useParams} from 'react-router-dom';
import Navbar from './components/Navbar';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import ProjectDetails from './pages/ProjectDetails';

function Details({user}){const {id}=useParams();const nav=useNavigate();return <ProjectDetails id={id} user={user} onBack={()=>nav('/')}/>;}
export default function App(){
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('rh_user'));}catch{return null;}});
 const nav=useNavigate();
 function login(u){setUser(u);}
 function Protected({children}){return user?children:<Navigate to="/login" replace/>;}
 return <><Navbar user={user} onNew={()=>nav('/?new=1')}/><Routes><Route path="/login" element={user?<Navigate to="/"/>:<Auth mode="login" onLogin={login}/>}/><Route path="/register" element={user?<Navigate to="/"/>:<Auth mode="register" onLogin={login}/>}/><Route path="/" element={<Protected><Dashboard onOpen={id=>nav(`/projects/${id}`)} onNew={()=>{}}/></Protected>}/><Route path="/projects/:id" element={<Protected><Details user={user}/></Protected>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes><footer className="footer">ResearchHub · Connect ideas. Advance discovery. <span>Built for collaborative research</span></footer></>;
}
