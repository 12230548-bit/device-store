import { Routes, Route } from "react-router-dom";
import DevicesProvider from "./DevicesProvider";
import Navbar from "./navbar.js";
import SamsungDevices from "./samsungDevices.js";
import AppleDevices from "./AppleDevices.js";
import TvDevices from "./tvDevices.js";
import ContactUs from "./ContactUs"; // <-- import ContactUs
import BoughtDevices from "./BoughtDevices.js";
import Login from "./Login.js";
import RegisterForm from "./RegisterAccount.js";
export default function App() {
  return (
    <DevicesProvider>
      <Navbar />
      <div className="container">
        <Routes>
            <Route path="Login" element={<Login/>}/>
          <Route path="/tv" element={<TvDevices />} />
          <Route path="/samsung" element={<SamsungDevices />} />
          <Route path="/apple" element={<AppleDevices />} />
          <Route path="/bought" element={<BoughtDevices />} /> 
          <Route path="/contact" element={<ContactUs />}/>
         
        
          
        </Routes>
      </div>
    </DevicesProvider>
  );
}
