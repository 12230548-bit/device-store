import { NavLink } from "react-router-dom";
import "./index.css";
export default function Navbar() {
  return (
    <nav className="navbar" style={{fontSize:"20px",padding:"20px",display:"flex",gap:"20px"}}>
      <span className="brand">device store</span>
      <NavLink to="/tv" className={({ isActive }) => (isActive ? "active" : "")}>
        tv devices
      </NavLink>
      <NavLink
        to="/apple"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        apple devices
      </NavLink>
     < NavLink to="/samsung" className={({ isActive }) => (isActive ? "active" : "")}>
        samsung devices
      </NavLink>
         < NavLink to="/bought" className={({ isActive }) => (isActive ? "active" : "")}>
          bought devices
      </NavLink>
       < NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>
          contact us
      </NavLink>
      < NavLink to="/Login" className={({ isActive }) => (isActive ? "active" : "")}>
          Login
      </NavLink>
      
    </nav>
  );
}

