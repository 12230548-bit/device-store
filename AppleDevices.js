import Device from "./device.js";
import { useContext } from "react";
import { devicesContext } from "./DevicesProvider.js";



export default function AppleDevices(){
const {devices,handleBuy} = useContext(devicesContext);

const appleDevices = devices.filter(item=>
    item.category==="apple"
);

return(


    <div style={{ display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "50"}}>
            {appleDevices.map((device)=> 
        <div style={{marginBottom:"20px"}}  key ={device.id}>
            <Device name={device.name} price = {device.price} image={device.image}   handleBuy={() => handleBuy(device)}   ></Device>
                
        </div>
    )}
    </div>
)

}